const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const { register, login, logout } = require('../controllers/auth.controller');

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

// POST /api/auth/logout (protected — client discards token)
router.post('/logout', requireAuth, logout);

module.exports = router;
