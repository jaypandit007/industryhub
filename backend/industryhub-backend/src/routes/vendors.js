const router = require('express').Router();
const { getAllVendors, getVendorBySlug } = require('../controllers/vendors.controller');

// GET /api/vendors
router.get('/', getAllVendors);

// GET /api/vendors/:slug?category=cutting-tools
router.get('/:slug', getVendorBySlug);

module.exports = router;
