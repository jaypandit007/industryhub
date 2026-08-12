import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/products';
import { getCategories } from '../api/categories';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop',
];

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [pagination, setPagination] = useState<any>({});
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { openRFQ, showToast } = useUI();
  const { addItem } = useCart();

  const category = params.get('category') || '';
  const sort = params.get('sort') || 'created_at';
  const page = Number(params.get('page') || 1);

  useEffect(() => {
    setLoading(true);
    getProducts({ category: category || undefined, sort, page, limit: 12 })
      .then(res => { setProducts(res.products); setPagination(res.pagination); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, sort, page]);

  useEffect(() => { getCategories().then(setCategories).catch(console.error); }, []);

  const setFilter = (key: string, val: string) => {
    const next = new URLSearchParams(params);
    if (val) next.set(key, val); else next.delete(key);
    next.delete('page');
    setParams(next);
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-breadcrumb">
            <Link to="/">Home</Link>
            <span className="page-breadcrumb-sep">›</span>
            <span>Products</span>
            {category && <><span className="page-breadcrumb-sep">›</span><span>{category}</span></>}
          </div>
          <div className="page-title">Industrial Products</div>
          <div className="page-desc">Source from 10,000+ verified industrial parts across Gujarat's manufacturing zones</div>
        </div>
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <aside className="filters-sidebar">
          <div className="filters-card">
            <div className="filter-section">
              <div className="filter-title">Category</div>
              <label className="filter-option">
                <input type="radio" name="cat" checked={!category} onChange={() => setFilter('category', '')} /> All Categories
              </label>
              {categories.map(c => (
                <label key={c.id} className="filter-option">
                  <input type="radio" name="cat" checked={category === c.slug} onChange={() => setFilter('category', c.slug)} />
                  {c.name}
                  <span className="filter-option-count">{c.sku_count || 0}</span>
                </label>
              ))}
            </div>
            <div className="filter-section">
              <div className="filter-title">Sort By</div>
              {[['created_at', 'Latest First'], ['price_asc', 'Price: Low to High'], ['price_desc', 'Price: High to Low'], ['rating', 'Top Rated']].map(([val, label]) => (
                <label key={val} className="filter-option">
                  <input type="radio" name="sort" checked={sort === val} onChange={() => setFilter('sort', val)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="products-grid-area">
          <div className="products-grid-toolbar">
            <div className="products-count">
              {pagination.total ? `${pagination.total.toLocaleString()} products found` : ''}
            </div>
          </div>
          {loading ? (
            <div className="loading-wrap"><div className="spinner" /><span>Loading products...</span></div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <div className="empty-state-title">No products found</div>
              <div className="empty-state-desc">Try removing filters or browsing a different category.</div>
            </div>
          ) : (
            <div className="products-grid-4">
              {products.map((p, i) => (
                <div className="product-card" key={p.id || i}>
                  <Link to={`/products/${p.slug}`} style={{ textDecoration: 'none' }}>
                    <div className="product-img-wrap">
                      <img src={p.image_url || FALLBACK_IMGS[i % FALLBACK_IMGS.length]} alt={p.name} loading="lazy" />
                      <div className="product-badges">
                        {p.stock_status === 'in_stock' && <span className="badge badge-green">✓ In Stock</span>}
                        {p.moq && <span className="badge badge-blue">MOQ: {p.moq} {p.moq_unit || 'pcs'}</span>}
                      </div>
                    </div>
                    <div className="product-body">
                      <div className="product-brand">{p.brand || p.vendor_name}</div>
                      <div className="product-name">{p.name}</div>
                      {p.base_price && <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--blue)', fontSize: 16, marginBottom: 6 }}>₹{p.base_price?.toLocaleString()}</div>}
                      <div className="product-stars">{stars(p.rating)} <span>({p.review_count || 0})</span></div>
                    </div>
                  </Link>
                  <div className="product-body" style={{ paddingTop: 0 }}>
                    <div className="product-actions">
                      <button className="btn-rfq" onClick={() => openRFQ(p.id)}>Get Quote</button>
                      <button className="btn-buy" onClick={() => { addItem({ id: p.id, product_id: p.id, name: p.name, brand: p.brand, base_price: p.base_price || 0, quantity: 1 }); showToast('Added to cart!', '🛒'); }}>Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination">
              <button className="page-btn" disabled={page <= 1} onClick={() => setFilter('page', String(page - 1))}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </button>
              {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => i + 1).map(p => (
                <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setFilter('page', String(p))}>{p}</button>
              ))}
              <button className="page-btn" disabled={page >= pagination.pages} onClick={() => setFilter('page', String(page + 1))}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
