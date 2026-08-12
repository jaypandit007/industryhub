const router = require('express').Router();
const { getAllCategories, getCategoryBySlug } = require('../controllers/categories.controller');

// GET /api/categories
router.get('/', getAllCategories);

// GET /api/categories/:slug
router.get('/:slug', getCategoryBySlug);

module.exports = router;
