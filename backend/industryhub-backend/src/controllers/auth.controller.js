const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const supabase = require('../../config/supabase');
const { sendWelcomeEmail } = require('../utils/email');
const { ok, created, badRequest, serverError } = require('../utils/response');

// ── Helper: generate JWT ──────────────────────────────────
const generateToken = (buyer) => {
  return jwt.sign(
    { id: buyer.id, email: buyer.email, name: buyer.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ── POST /api/auth/register ───────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, phone, password, company_name, gst_number } = req.body;

    if (!name)     return badRequest(res, 'Name is required');
    if (!email)    return badRequest(res, 'Email is required');
    if (!password) return badRequest(res, 'Password is required');
    if (password.length < 8) return badRequest(res, 'Password must be at least 8 characters');

    // Check if email already exists
    const { data: existing } = await supabase
      .from('buyers')
      .select('id')
      .eq('email', email.toLowerCase())
      .single();

    if (existing) return badRequest(res, 'An account with this email already exists');

    // Hash password
    const password_hash = await bcrypt.hash(password, 12);

    // Create buyer
    const { data: buyer, error } = await supabase
      .from('buyers')
      .insert({
        name,
        email:        email.toLowerCase(),
        phone:        phone        || null,
        company_name: company_name || null,
        gst_number:   gst_number   || null,
        password_hash,
      })
      .select('id, name, email, phone, company_name, gst_number, created_at')
      .single();

    if (error) return serverError(res, error);

    // Send welcome email (non-blocking)
    sendWelcomeEmail({ to: buyer.email, name: buyer.name }).catch(console.error);

    const token = generateToken(buyer);
    return created(res, { token, buyer }, 'Account created successfully');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── POST /api/auth/login ──────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email)    return badRequest(res, 'Email is required');
    if (!password) return badRequest(res, 'Password is required');

    // Fetch buyer with password hash
    const { data: buyer } = await supabase
      .from('buyers')
      .select('id, name, email, phone, company_name, gst_number, password_hash, created_at')
      .eq('email', email.toLowerCase())
      .single();

    if (!buyer) return badRequest(res, 'Invalid email or password');

    // Compare password
    const isMatch = await bcrypt.compare(password, buyer.password_hash);
    if (!isMatch) return badRequest(res, 'Invalid email or password');

    const { password_hash, ...buyerData } = buyer; // strip hash from response

    const token = generateToken(buyerData);
    return ok(res, { token, buyer: buyerData }, 'Logged in successfully');
  } catch (err) {
    return serverError(res, err);
  }
};

// ── POST /api/auth/logout ─────────────────────────────────
// JWT is stateless — client just discards the token
// This endpoint is here for completeness and future token blacklisting
const logout = (req, res) => {
  return ok(res, null, 'Logged out successfully');
};

module.exports = { register, login, logout };
