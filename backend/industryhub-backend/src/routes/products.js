const router = require('express').Router();
const { getAllProducts, getFeaturedProducts, getProductBySlug } = require('../controllers/products.controller');

// GET /api/products?category=cutting-tools&subcategory=end-mills&page=1&limit=20&sort=price_asc
router.get('/', getAllProducts);

// GET /api/products/featured
router.get('/featured', getFeaturedProducts);

// GET /api/products/:slug
router.get('/:slug', getProductBySlug);

module.exports = router;
