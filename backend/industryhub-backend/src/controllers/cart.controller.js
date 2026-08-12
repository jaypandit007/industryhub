const supabase = require('../../config/supabase');
const { ok, created, badRequest, notFound, serverError } = require('../utils/response');

// ── Helper: resolve cart owner ────────────────────────────
// Returns { buyer_id } or { guest_session_id } depending on who is making the request
const resolveCartOwner = (req) => {
  if (req.buyer?.id) return { buyer_id: req.buyer.id, guest_session_id: null };
  const sessionId = req.headers['x-guest-session'];
  if (sessionId)    return { buyer_id: null, guest_session_id: sessionId };
  return null;
};

// ── Helper: build cart filter for Supabase query ──────────
const cartFilter = (query, owner) => {
  if (owner.buyer_id)         return query.eq('buyer_id', owner.buyer_id);
  if (owner.guest_session_id) return query.eq('guest_session_id', owner.guest_session_id);
  return query;
};

// ── POST /api/cart/session ────────────────────────────────
// Creates a guest session and returns the session UUID
// Frontend should store this in localStorage and send as X-Guest-Session header
const createGuestSession = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('guest_sessions')
      .insert({})
      .select('id, created_at, expires_at')
      .single();

    if (error) return serverError(res, error);
    return created(res, { session_id: data.id }, 'Guest session created');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── GET /api/cart ─────────────────────────────────────────
// Returns all cart items for this buyer / guest session
const getCart = async (req, res) => {
  try {
    const owner = resolveCartOwner(req);
    if (!owner) return ok(res, { items: [], total: 0, item_count: 0 });

    let query = supabase
      .from('cart_items')
      .select(`
        id, quantity, added_at,
        products (
          id, name, slug, brand, base_price, moq, moq_unit, stock_status,
          product_images ( image_url, is_primary ),
          price_tiers ( min_quantity, price_per_unit ),
          vendors ( name, slug )
        )
      `);

    query = cartFilter(query, owner);

    const { data: items, error } = await query;
    if (error) return serverError(res, error);

    // Calculate effective price per item (best tier for their quantity)
    const enriched = items.map(item => {
      const tiers    = item.products.price_tiers || [];
      const qty      = item.quantity;
      const eligible = tiers.filter(t => t.min_quantity <= qty).sort((a, b) => b.min_quantity - a.min_quantity);
      const price    = eligible.length ? eligible[0].price_per_unit : item.products.base_price;

      return {
        ...item,
        effective_price: price,
        subtotal:        price * qty,
      };
    });

    const total      = enriched.reduce((sum, i) => sum + i.subtotal, 0);
    const item_count = enriched.reduce((sum, i) => sum + i.quantity, 0);

    return ok(res, { items: enriched, total, item_count });
  } catch (err) {
    return serverError(res, err);
  }
};

// ── POST /api/cart ────────────────────────────────────────
// Add a product to cart (or increase quantity if already in cart)
const addToCart = async (req, res) => {
  try {
    const owner = resolveCartOwner(req);
    if (!owner) return badRequest(res, 'No session found. Please create a guest session first.');

    const { product_id, quantity = 1 } = req.body;
    if (!product_id) return badRequest(res, 'product_id is required');
    if (quantity < 1) return badRequest(res, 'Quantity must be at least 1');

    // Check product exists and is active
    const { data: product } = await supabase
      .from('products')
      .select('id, moq')
      .eq('id', product_id)
      .eq('is_active', true)
      .single();

    if (!product) return notFound(res, 'Product not found');
    if (quantity < product.moq) return badRequest(res, `Minimum order quantity is ${product.moq}`);

    // Check if already in cart
    let existingQuery = supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('product_id', product_id);
    existingQuery = cartFilter(existingQuery, owner);

    const { data: existing } = await existingQuery.single();

    if (existing) {
      // Update quantity
      const { data, error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + Number(quantity) })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) return serverError(res, error);
      return ok(res, data, 'Cart updated');
    } else {
      // Insert new item
      const { data, error } = await supabase
        .from('cart_items')
        .insert({ ...owner, product_id, quantity: Number(quantity) })
        .select()
        .single();

      if (error) return serverError(res, error);
      return created(res, data, 'Added to cart');
    }
  } catch (err) {
    return serverError(res, err);
  }
};

// ── PATCH /api/cart/:id ───────────────────────────────────
// Update quantity of a specific cart item
const updateCartItem = async (req, res) => {
  try {
    const owner = resolveCartOwner(req);
    if (!owner) return badRequest(res, 'No session found');

    const { id }       = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) return badRequest(res, 'Quantity must be at least 1');

    // Verify this cart item belongs to this owner
    let ownerCheck = supabase
      .from('cart_items')
      .select('id, product_id')
      .eq('id', id);
    ownerCheck = cartFilter(ownerCheck, owner);
    const { data: item } = await ownerCheck.single();

    if (!item) return notFound(res, 'Cart item not found');

    // Check MOQ
    const { data: product } = await supabase
      .from('products')
      .select('moq')
      .eq('id', item.product_id)
      .single();

    if (quantity < product.moq) return badRequest(res, `Minimum order quantity is ${product.moq}`);

    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity: Number(quantity) })
      .eq('id', id)
      .select()
      .single();

    if (error) return serverError(res, error);
    return ok(res, data, 'Cart item updated');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── DELETE /api/cart/:id ──────────────────────────────────
// Remove a specific item from cart
const removeFromCart = async (req, res) => {
  try {
    const owner = resolveCartOwner(req);
    if (!owner) return badRequest(res, 'No session found');

    const { id } = req.params;

    let ownerCheck = supabase
      .from('cart_items')
      .select('id')
      .eq('id', id);
    ownerCheck = cartFilter(ownerCheck, owner);
    const { data: item } = await ownerCheck.single();

    if (!item) return notFound(res, 'Cart item not found');

    await supabase.from('cart_items').delete().eq('id', id);
    return ok(res, null, 'Item removed from cart');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── DELETE /api/cart ──────────────────────────────────────
// Clear the entire cart
const clearCart = async (req, res) => {
  try {
    const owner = resolveCartOwner(req);
    if (!owner) return badRequest(res, 'No session found');

    let query = supabase.from('cart_items').delete();
    query = cartFilter(query, owner);
    await query;

    return ok(res, null, 'Cart cleared');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── POST /api/cart/merge ──────────────────────────────────
// Called when a guest logs in — merges guest cart into buyer cart
const mergeCart = async (req, res) => {
  try {
    if (!req.buyer?.id) return badRequest(res, 'Must be logged in to merge cart');

    const { guest_session_id } = req.body;
    if (!guest_session_id) return badRequest(res, 'guest_session_id is required');

    // Get guest cart items
    const { data: guestItems } = await supabase
      .from('cart_items')
      .select('product_id, quantity')
      .eq('guest_session_id', guest_session_id);

    if (!guestItems || guestItems.length === 0) return ok(res, null, 'No guest items to merge');

    // For each guest item, upsert into buyer cart
    for (const item of guestItems) {
      const { data: existing } = await supabase
        .from('cart_items')
        .select('id, quantity')
        .eq('buyer_id', req.buyer.id)
        .eq('product_id', item.product_id)
        .single();

      if (existing) {
        await supabase
          .from('cart_items')
          .update({ quantity: existing.quantity + item.quantity })
          .eq('id', existing.id);
      } else {
        await supabase
          .from('cart_items')
          .insert({ buyer_id: req.buyer.id, guest_session_id: null, product_id: item.product_id, quantity: item.quantity });
      }
    }

    // Delete guest cart
    await supabase.from('cart_items').delete().eq('guest_session_id', guest_session_id);
    await supabase.from('guest_sessions').delete().eq('id', guest_session_id);

    return ok(res, null, 'Guest cart merged successfully');
  } catch (err) {
    return serverError(res, err);
  }
};

module.exports = { createGuestSession, getCart, addToCart, updateCartItem, removeFromCart, clearCart, mergeCart };
