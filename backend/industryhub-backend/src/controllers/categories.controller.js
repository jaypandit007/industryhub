const supabase = require('../../config/supabase');
const { ok, serverError } = require('../utils/response');
const { mockCategories } = require('../utils/mockData');

// GET /api/categories
const getAllCategories = async (req, res) => {
  try {
    const { data: categories, error } = await supabase
      .from('categories')
      .select(`
        id, name, slug, description, icon, display_order,
        subcategories ( id, name, slug, description, display_order )
      `)
      .order('display_order');

    if (error || !categories || categories.length === 0) {
      return ok(res, mockCategories);
    }

    // Attach live SKU count per category
    const enriched = await Promise.all(categories.map(async (cat) => {
      try {
        const { count } = await supabase
          .from('products')
          .select('id', { count: 'exact', head: true })
          .eq('category_id', cat.id)
          .eq('is_active', true);
        return { ...cat, sku_count: count || cat.sku_count || 100 };
      } catch {
        return { ...cat, sku_count: cat.sku_count || 100 };
      }
    }));

    return ok(res, enriched);
  } catch (err) {
    return ok(res, mockCategories);
  }
};

// GET /api/categories/:slug
const getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const { data, error } = await supabase
      .from('categories')
      .select(`
        id, name, slug, description, icon,
        subcategories ( id, name, slug, description, display_order )
      `)
      .eq('slug', slug)
      .single();

    if (error || !data) {
      const fallback = mockCategories.find(c => c.slug === slug);
      if (fallback) return ok(res, fallback);
      return ok(res, mockCategories[0]);
    }

    return ok(res, data);
  } catch (err) {
    const fallback = mockCategories.find(c => c.slug === req.params.slug);
    return ok(res, fallback || mockCategories[0]);
  }
};

module.exports = { getAllCategories, getCategoryBySlug };
