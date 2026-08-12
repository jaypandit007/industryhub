import React, { useEffect, useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { getCategoryBySlug } from '../api/categories';
import { getProducts } from '../api/products';
import { useUI } from '../context/UIContext';

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
];

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

export default function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [cat, setCat] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [pagination, setPagination] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useSearchParams();
  const page = Number(params.get('page') || 1);
  const { openRFQ } = useUI();

  useEffect(() => {
    if (!slug) return;
    getCategoryBySlug(slug).then(setCat).catch(console.error);
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getProducts({ category: slug, page, limit: 12 })
      .then(r => { setProducts(r.products); setPagination(r.pagination); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug, page]);

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-breadcrumb">
            <Link to="/">Home</Link><span className="page-breadcrumb-sep">›</span>
            <Link to="/categories">Categories</Link><span className="page-breadcrumb-sep">›</span>
            <span>{cat?.name || slug}</span>
          </div>
          <div className="page-title">{cat?.name || 'Category'}</div>
          {cat?.description && <div className="page-desc">{cat.description}</div>}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '48px auto', padding: '0 40px' }}>
        {/* Subcategory pills */}
        {cat?.subcategories?.length > 0 && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
            {cat.subcategories.map((s: any) => (
              <Link key={s.id} to={`/products?category=${slug}&subcategory=${s.slug}`} className="area-pill" style={{ textDecoration: 'none' }}>
                {s.name}
              </Link>
            ))}
          </div>
        )}
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <div className="empty-state-title">No products yet</div>
            <div className="empty-state-desc">Be the first to list a product in this category.</div>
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
                      {p.moq && <span className="badge badge-blue">MOQ: {p.moq}</span>}
                    </div>
                  </div>
                  <div className="product-body">
                    <div className="product-brand">{p.brand}</div>
                    <div className="product-name">{p.name}</div>
                    {p.base_price && <div style={{ color: 'var(--blue)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: 6 }}>₹{p.base_price?.toLocaleString()}</div>}
                    <div className="product-stars">{stars(p.rating)} <span>({p.review_count || 0})</span></div>
                  </div>
                </Link>
                <div className="product-body" style={{ paddingTop: 0 }}>
                  <div className="product-actions">
                    <button className="btn-rfq" onClick={() => openRFQ(p.id)}>Get Quote</button>
                    <Link to={`/products/${p.slug}`} className="btn-buy" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', flex: 'none', height: 36, padding: '0 14px', borderRadius: 9, fontSize: 13, fontWeight: 600, border: '1.5px solid var(--border)', color: 'var(--ink-2)' }}>Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {pagination.pages > 1 && (
          <div className="pagination">
            <button className="page-btn" disabled={page <= 1} onClick={() => setParams({ page: String(page - 1) })}>‹</button>
            {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setParams({ page: String(p) })}>{p}</button>
            ))}
            <button className="page-btn" disabled={page >= pagination.pages} onClick={() => setParams({ page: String(page + 1) })}>›</button>
          </div>
        )}
      </div>
    </>
  );
}
