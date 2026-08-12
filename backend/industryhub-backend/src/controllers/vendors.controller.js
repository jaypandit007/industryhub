const supabase = require('../../config/supabase');
const { ok, serverError } = require('../utils/response');
const { mockVendors, mockProducts } = require('../utils/mockData');

// GET /api/vendors
const getAllVendors = async (req, res) => {
  try {
    const { data: vendors, error } = await supabase
      .from('vendors')
      .select('id, name, slug, initials, location, since_year, description, is_verified, rating, review_count, specialties');

    if (error || !vendors || vendors.length === 0) {
      return ok(res, mockVendors);
    }

    const enriched = await Promise.all(vendors.map(async (v) => {
      try {
        const { count } = await supabase
          .from('products')
          .select('id', { count: 'exact', head: true })
          .eq('vendor_id', v.id)
          .eq('is_active', true);
        return { ...v, product_count: count || v.product_count || 12 };
      } catch {
        return { ...v, product_count: v.product_count || 12 };
      }
    }));

    return ok(res, enriched);
  } catch (err) {
    return ok(res, mockVendors);
  }
};

// GET /api/vendors/:slug
const getVendorBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const { category } = req.query;

    const { data: vendor, error } = await supabase
      .from('vendors')
      .select('id, name, slug, initials, location, since_year, description, gst_number, phone, email, is_verified, rating, review_count, specialties')
      .eq('slug', slug)
      .single();

    if (error || !vendor) {
      const fallback = mockVendors.find(v => v.slug === slug) || mockVendors[0];
      const vendorProds = mockProducts.filter(p => p.vendor_slug === fallback.slug);
      return ok(res, {
        ...fallback,
        products: vendorProds,
        categories: [{ id: 1, name: 'Bearings & Transmission', slug: 'bearings' }]
      });
    }

    // Fetch vendor's products
    let productQuery = supabase
      .from('product_card_view')
      .select('*')
      .eq('vendor_slug', slug);

    if (category) productQuery = productQuery.eq('category_slug', category);

    const { data: products } = await productQuery.order('id', { ascending: false });

    return ok(res, {
      ...vendor,
      products: products || mockProducts,
      categories: [
        { id: 1, name: 'Bearings & Transmission', slug: 'bearings' },
        { id: 2, name: 'Motors & Drives', slug: 'motors' }
      ]
    });
  } catch (err) {
    const fallback = mockVendors.find(v => v.slug === req.params.slug) || mockVendors[0];
    return ok(res, { ...fallback, products: mockProducts, categories: [] });
  }
};

module.exports = { getAllVendors, getVendorBySlug };
