const supabase = require('../../config/supabase');
const { ok, serverError } = require('../utils/response');
const { mockProducts } = require('../utils/mockData');

// GET /api/products
const getAllProducts = async (req, res) => {
  try {
    const {
      category,
      subcategory,
      vendor,
      featured,
      page  = 1,
      limit = 20,
      sort  = 'created_at',
    } = req.query;

    const offset = (Number(page) - 1) * Number(limit);

    let query = supabase
      .from('product_card_view')
      .select('*', { count: 'exact' });

    if (category)            query = query.eq('category_slug', category);
    if (subcategory)         query = query.eq('subcategory_slug', subcategory);
    if (vendor)              query = query.eq('vendor_slug', vendor);
    if (featured === 'true') query = query.eq('is_featured', true);

    if (sort === 'price_asc')        query = query.order('base_price', { ascending: true });
    else if (sort === 'price_desc') query = query.order('base_price', { ascending: false });
    else if (sort === 'rating')     query = query.order('rating', { ascending: false });
    else query = query.order('id', { ascending: false });

    query = query.range(offset, offset + Number(limit) - 1);

    const { data, error, count } = await query;
    if (error || !data || data.length === 0) {
      let filtered = [...mockProducts];
      if (category) filtered = filtered.filter(p => p.category_slug === category);
      if (vendor)   filtered = filtered.filter(p => p.vendor_slug === vendor);
      return ok(res, {
        products: filtered,
        pagination: { total: filtered.length, page: 1, limit: Number(limit), pages: 1 }
      });
    }

    return ok(res, {
      products:   data,
      pagination: {
        total: count || data.length,
        page:  Number(page),
        limit: Number(limit),
        pages: Math.ceil((count || data.length) / Number(limit)),
      },
    });
  } catch (err) {
    return ok(res, {
      products: mockProducts,
      pagination: { total: mockProducts.length, page: 1, limit: 20, pages: 1 }
    });
  }
};

// GET /api/products/featured
const getFeaturedProducts = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('product_card_view')
      .select('*')
      .eq('is_featured', true)
      .limit(10);

    if (error || !data || data.length === 0) {
      return ok(res, mockProducts.filter(p => p.is_featured));
    }
    return ok(res, data);
  } catch (err) {
    return ok(res, mockProducts.filter(p => p.is_featured));
  }
};

// GET /api/products/:slug
const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const { data: product, error } = await supabase
      .from('products')
      .select(`
        id, name, slug, brand, description,
        base_price, moq, moq_unit, stock_status,
        rating, review_count, is_featured,
        categories   ( id, name, slug ),
        subcategories( id, name, slug ),
        vendors      ( id, name, slug, location, since_year, description, is_verified, rating, review_count, specialties )
      `)
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (error || !product) {
      const fallback = mockProducts.find(p => p.slug === slug) || mockProducts[0];
      return ok(res, {
        ...fallback,
        categories: { id: 1, name: 'Bearings & Transmission', slug: fallback.category_slug },
        vendors: { id: 1, name: fallback.vendor_name, slug: fallback.vendor_slug, location: 'Ahmedabad', is_verified: true },
        images: [{ id: 1, image_url: fallback.image_url }],
        specs: fallback.specs || [],
        price_tiers: fallback.price_tiers || [],
        related: mockProducts.filter(p => p.slug !== fallback.slug).slice(0, 4)
      });
    }

    const { data: images } = await supabase
      .from('product_images')
      .select('id, image_url, is_primary, display_order')
      .eq('product_id', product.id)
      .order('display_order');

    const { data: specs } = await supabase
      .from('product_specs')
      .select('id, spec_name, spec_value, display_order')
      .eq('product_id', product.id)
      .order('display_order');

    const { data: priceTiers } = await supabase
      .from('price_tiers')
      .select('id, min_quantity, price_per_unit')
      .eq('product_id', product.id)
      .order('min_quantity');

    const { data: related } = await supabase
      .from('product_card_view')
      .select('*')
      .limit(4);

    return ok(res, {
      ...product,
      images:      images     || [{ id: 1, image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop' }],
      specs:       specs      || [],
      price_tiers: priceTiers || [],
      related:     related    || [],
    });
  } catch (err) {
    const fallback = mockProducts.find(p => p.slug === req.params.slug) || mockProducts[0];
    return ok(res, {
      ...fallback,
      categories: { id: 1, name: 'Industrial', slug: 'industrial' },
      vendors: { id: 1, name: fallback.vendor_name, slug: fallback.vendor_slug, location: 'Ahmedabad', is_verified: true },
      images: [{ id: 1, image_url: fallback.image_url }],
      specs: [],
      price_tiers: [],
      related: []
    });
  }
};

module.exports = { getAllProducts, getFeaturedProducts, getProductBySlug };
