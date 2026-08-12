const router = require('express').Router();
const { requireAuth, optionalAuth } = require('../middleware/auth');
const { submitRFQ, getBuyerRFQs, getRFQById } = require('../controllers/rfq.controller');

// POST /api/rfq — no account required, optionalAuth attaches buyer if logged in
router.post('/', optionalAuth, submitRFQ);

// GET /api/rfq — buyer's own RFQ history (login required)
router.get('/', requireAuth, getBuyerRFQs);

// GET /api/rfq/:id — single RFQ (login required, must own it)
router.get('/:id', requireAuth, getRFQById);

module.exports = router;
