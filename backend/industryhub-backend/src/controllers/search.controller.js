const supabase = require('../../config/supabase');
const { ok } = require('../utils/response');
const { mockProducts, mockVendors, mockCategories } = require('../utils/mockData');

// GET /api/search?q=end+mill
const search = async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;
    const term = (q || '').trim().toLowerCase();

    if (!term || term.length < 2) {
      return ok(res, {
        query: '',
        products: { data: mockProducts, total: mockProducts.length, page: 1, limit: 20, pages: 1 },
        vendors: mockVendors,
        categories: mockCategories,
      });
    }

    const { data: products } = await supabase
      .from('product_card_view')
      .select('*')
      .or(`name.ilike.%${term}%,brand.ilike.%${term}%`);

    const { data: vendors } = await supabase
      .from('vendors')
      .select('id, name, slug, initials, location, since_year, is_verified, rating, specialties')
      .or(`name.ilike.%${term}%,location.ilike.%${term}%`);

    const { data: categories } = await supabase
      .from('categories')
      .select('id, name, slug, description, icon')
      .ilike('name', `%${term}%`);

    const matchedProds = (products && products.length > 0)
      ? products
      : mockProducts.filter(p => p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term));

    const matchedVendors = (vendors && vendors.length > 0)
      ? vendors
      : mockVendors.filter(v => v.name.toLowerCase().includes(term) || v.location.toLowerCase().includes(term));

    const matchedCats = (categories && categories.length > 0)
      ? categories
      : mockCategories.filter(c => c.name.toLowerCase().includes(term));

    return ok(res, {
      query: term,
      products: {
        data:  matchedProds,
        total: matchedProds.length,
        page:  Number(page),
        limit: Number(limit),
        pages: 1,
      },
      vendors:    matchedVendors,
      categories: matchedCats,
    });
  } catch (err) {
    return ok(res, {
      query: req.query.q || '',
      products: { data: mockProducts, total: mockProducts.length, page: 1, limit: 20, pages: 1 },
      vendors: mockVendors,
      categories: mockCategories,
    });
  }
};

// GET /api/search/suggestions?q=end
const suggestions = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2) return ok(res, []);

    const term = q.trim().toLowerCase();

    const matchedCats = mockCategories
      .filter(c => c.name.toLowerCase().includes(term))
      .slice(0, 3)
      .map(c => ({ type: 'category', label: c.name, slug: c.slug }));

    const matchedProds = mockProducts
      .filter(p => p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term))
      .slice(0, 6)
      .map(p => ({ type: 'product', label: `${p.brand} ${p.name}`, slug: p.slug }));

    return ok(res, [...matchedCats, ...matchedProds]);
  } catch (err) {
    return ok(res, []);
  }
};

module.exports = { search, suggestions };
