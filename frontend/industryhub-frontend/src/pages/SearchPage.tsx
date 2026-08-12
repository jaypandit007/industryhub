import React, { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { search } from '../api/search';
import { useUI } from '../context/UIContext';

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
];

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { openRFQ } = useUI();

  useEffect(() => {
    setQuery(q);
    if (!q) return;
    setLoading(true);
    search(q).then(setResults).catch(console.error).finally(() => setLoading(false));
  }, [q]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <div className="search-header">
        <div className="search-header-inner">
          <div className="page-breadcrumb" style={{ marginBottom: 12 }}>
            <Link to="/">Home</Link><span className="page-breadcrumb-sep">›</span><span>Search</span>
          </div>
          <div className="page-title">{q ? `Results for "${q}"` : 'Search'}</div>
          <form className="search-big" onSubmit={handleSearch} style={{ maxWidth: 600, marginTop: 20 }}>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search parts, brands, categories..." />
            <button type="submit" className="search-big-btn">Search</button>
          </form>
        </div>
      </div>

      <div className="search-body">
        {loading && <div className="loading-wrap"><div className="spinner" /><span>Searching...</span></div>}
        {!loading && !q && (
          <div className="empty-state"><div className="empty-state-icon">🔍</div><div className="empty-state-title">Start searching</div><div className="empty-state-desc">Type above to search industrial parts, brands, and suppliers.</div></div>
        )}
        {!loading && q && results && (
          <>
            {results.categories?.length > 0 && (
              <div style={{ marginBottom: 40 }}>
                <div className="search-section-title">Categories</div>
                <div className="search-cats-grid">
                  {results.categories.map((c: any) => (
                    <Link key={c.id} to={`/categories/${c.slug}`} className="search-cat-pill">
                      <span>{c.icon || '📦'}</span>{c.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {results.vendors?.length > 0 && (
              <div style={{ marginBottom: 40 }}>
                <div className="search-section-title">Vendors ({results.vendors.length})</div>
                <div className="vendors-grid">
                  {results.vendors.map((v: any, i: number) => (
                    <div key={v.id || i} className="vendor-card">
                      <div className="vendor-logo-wrap">{v.initials || v.name?.slice(0, 2).toUpperCase()}</div>
                      <div className="vendor-name">{v.name}</div>
                      <div className="vendor-area">📍 {v.location}</div>
                      <div className="vendor-specialty">{(v.specialties || []).slice(0, 2).join(', ')}</div>
                      <div className="vendor-meta">{v.is_verified && <span className="badge badge-blue">✓ Verified</span>}</div>
                      <div className="vendor-stars"><span className="stars">{stars(v.rating)}</span><span>{v.rating?.toFixed(1)}</span></div>
                      <Link to={`/vendors/${v.slug}`}><button className="btn-vendor">Visit Vendor →</button></Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {results.products?.data?.length > 0 && (
              <div>
                <div className="search-section-title">Products ({results.products.total?.toLocaleString()} found)</div>
                <div className="products-grid-4">
                  {results.products.data.map((p: any, i: number) => (
                    <div key={p.id || i} className="product-card">
                      <Link to={`/products/${p.slug}`} style={{ textDecoration: 'none' }}>
                        <div className="product-img-wrap">
                          <img src={p.image_url || FALLBACK_IMGS[i % FALLBACK_IMGS.length]} alt={p.name} loading="lazy" />
                          <div className="product-badges">
                            {p.stock_status === 'in_stock' && <span className="badge badge-green">✓ In Stock</span>}
                          </div>
                        </div>
                        <div className="product-body">
                          <div className="product-brand">{p.brand}</div>
                          <div className="product-name">{p.name}</div>
                          {p.base_price && <div style={{ color: 'var(--blue)', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 6 }}>₹{p.base_price?.toLocaleString()}</div>}
                          <div className="product-stars">{stars(p.rating)} <span>({p.review_count || 0})</span></div>
                        </div>
                      </Link>
                      <div className="product-body" style={{ paddingTop: 0 }}>
                        <div className="product-actions">
                          <button className="btn-rfq" onClick={() => openRFQ(p.id)}>Get Quote</button>
                          <Link to={`/products/${p.slug}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 36, padding: '0 14px', borderRadius: 9, fontSize: 13, fontWeight: 600, border: '1.5px solid var(--border)', color: 'var(--ink-2)', textDecoration: 'none' }}>View</Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {results.products?.data?.length === 0 && results.vendors?.length === 0 && (
              <div className="empty-state"><div className="empty-state-icon">🔍</div><div className="empty-state-title">No results found for "{q}"</div><div className="empty-state-desc">Try different keywords or browse our categories.</div><Link to="/categories" className="btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>Browse Categories</Link></div>
            )}
          </>
        )}
      </div>
    </>
  );
}
