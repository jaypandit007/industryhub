const router = require('express').Router();
const { requireAuth, optionalAuth } = require('../middleware/auth');
const {
  createGuestSession,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  mergeCart,
} = require('../controllers/cart.controller');

// POST /api/cart/session — create a guest session (no auth needed)
router.post('/session', createGuestSession);

// POST /api/cart/merge — merge guest cart into buyer cart (login required)
router.post('/merge', requireAuth, mergeCart);

// All below: optionalAuth — works for both guest and logged-in buyer
router.get('/',       optionalAuth, getCart);
router.post('/',      optionalAuth, addToCart);
router.patch('/:id',  optionalAuth, updateCartItem);
router.delete('/:id', optionalAuth, removeFromCart);
router.delete('/',    optionalAuth, clearCart);

module.exports = router;
