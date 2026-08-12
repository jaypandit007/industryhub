const router = require('express').Router();
const { search, suggestions } = require('../controllers/search.controller');

// GET /api/search?q=end+mill&page=1&limit=20
router.get('/', search);

// GET /api/search/suggestions?q=end
router.get('/suggestions', suggestions);

module.exports = router;
