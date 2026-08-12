const bcrypt   = require('bcryptjs');
const supabase = require('../../config/supabase');
const { ok, badRequest, notFound, serverError } = require('../utils/response');

// ── GET /api/buyer/profile ────────────────────────────────
const getProfile = async (req, res) => {
  try {
    const { data: buyer, error } = await supabase
      .from('buyers')
      .select('id, name, email, phone, company_name, gst_number, address, city, state, pincode, created_at')
      .eq('id', req.buyer.id)
      .single();

    if (error || !buyer) return notFound(res, 'Buyer not found');
    return ok(res, buyer);
  } catch (err) {
    return serverError(res, err);
  }
};

// ── PATCH /api/buyer/profile ──────────────────────────────
const updateProfile = async (req, res) => {
  try {
    const { name, phone, company_name, gst_number, address, city, state, pincode } = req.body;

    const { data, error } = await supabase
      .from('buyers')
      .update({ name, phone, company_name, gst_number, address, city, state, pincode })
      .eq('id', req.buyer.id)
      .select('id, name, email, phone, company_name, gst_number, address, city, state, pincode')
      .single();

    if (error) return serverError(res, error);
    return ok(res, data, 'Profile updated');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── PATCH /api/buyer/password ─────────────────────────────
const changePassword = async (req, res) => {
  try {
    const { current_password, new_password } = req.body;

    if (!current_password) return badRequest(res, 'Current password is required');
    if (!new_password)     return badRequest(res, 'New password is required');
    if (new_password.length < 8) return badRequest(res, 'New password must be at least 8 characters');

    // Get current hash
    const { data: buyer } = await supabase
      .from('buyers')
      .select('password_hash')
      .eq('id', req.buyer.id)
      .single();

    const isMatch = await require('bcryptjs').compare(current_password, buyer.password_hash);
    if (!isMatch) return badRequest(res, 'Current password is incorrect');

    const password_hash = await require('bcryptjs').hash(new_password, 12);

    await supabase
      .from('buyers')
      .update({ password_hash })
      .eq('id', req.buyer.id);

    return ok(res, null, 'Password changed successfully');
  } catch (err) {
    return serverError(res, err);
  }
};

module.exports = { getProfile, updateProfile, changePassword };
