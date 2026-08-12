const supabase = require('../../config/supabase');
const { sendRFQConfirmation } = require('../utils/email');
const { ok, created, badRequest, notFound, serverError } = require('../utils/response');

// ── POST /api/rfq ─────────────────────────────────────────
// Submit an RFQ — no login required
// Buyer ID is attached if they happen to be logged in
const submitRFQ = async (req, res) => {
  try {
    const {
      category_id,
      product_id,
      requirement,
      quantity,
      needed_by,
      company_name,
      gst_number,
      contact_name,
      phone,
      email,        // for confirmation email (not stored in rfqs table)
    } = req.body;

    // Required fields
    if (!requirement)   return badRequest(res, 'Requirement description is required');
    if (!contact_name)  return badRequest(res, 'Contact name is required');
    if (!phone)         return badRequest(res, 'Phone number is required');

    const rfqPayload = {
      buyer_id:     req.buyer?.id || null,
      category_id:  category_id  || null,
      product_id:   product_id   || null,
      requirement,
      quantity:     quantity     || null,
      needed_by:    needed_by    || null,
      company_name: company_name || null,
      gst_number:   gst_number   || null,
      contact_name,
      phone,
      status: 'open',
    };

    const { data, error } = await supabase
      .from('rfqs')
      .insert(rfqPayload)
      .select()
      .single();

    if (error) return serverError(res, error);

    // Send confirmation email if email provided (no account needed)
    if (email) {
      try {
        await sendRFQConfirmation({
          to:          email,
          name:        contact_name,
          rfqId:       data.id,
          requirement,
        });
      } catch (emailErr) {
        // Don't fail the request if email fails — just log it
        console.error('RFQ email failed:', emailErr.message);
      }
    }

    return created(res, { rfq_id: data.id, status: data.status }, 'RFQ submitted successfully. We will contact you within 24 hours.');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── GET /api/rfq ──────────────────────────────────────────
// Get all RFQs for the logged-in buyer
const getBuyerRFQs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('rfqs')
      .select(`
        id, requirement, quantity, needed_by, company_name,
        contact_name, phone, status, created_at,
        categories ( name, slug ),
        products   ( name, slug )
      `)
      .eq('buyer_id', req.buyer.id)
      .order('created_at', { ascending: false });

    if (error) return serverError(res, error);
    return ok(res, data);
  } catch (err) {
    return serverError(res, err);
  }
};

// ── GET /api/rfq/:id ──────────────────────────────────────
// Get a single RFQ by ID (buyer must own it)
const getRFQById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('rfqs')
      .select(`
        id, requirement, quantity, needed_by, company_name,
        gst_number, contact_name, phone, status, created_at,
        categories ( name, slug ),
        products   ( name, slug, brand )
      `)
      .eq('id', id)
      .eq('buyer_id', req.buyer.id)
      .single();

    if (error || !data) return notFound(res, 'RFQ not found');
    return ok(res, data);
  } catch (err) {
    return serverError(res, err);
  }
};

module.exports = { submitRFQ, getBuyerRFQs, getRFQById };
