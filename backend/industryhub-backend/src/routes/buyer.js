const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const { getProfile, updateProfile, changePassword } = require('../controllers/buyer.controller');

// All buyer routes require login
router.get('/profile',          requireAuth, getProfile);
router.patch('/profile',        requireAuth, updateProfile);
router.patch('/password',       requireAuth, changePassword);

module.exports = router;
