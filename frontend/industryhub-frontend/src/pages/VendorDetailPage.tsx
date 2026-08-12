import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVendorBySlug } from '../api/vendors';
import { useUI } from '../context/UIContext';

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
];

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

export default function VendorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [vendor, setVendor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [catFilter, setCatFilter] = useState('');
  const { openRFQ } = useUI();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getVendorBySlug(slug, catFilter || undefined).then(setVendor).catch(console.error).finally(() => setLoading(false));
  }, [slug, catFilter]);

  if (loading) return <div className="loading-wrap" style={{ marginTop: 'var(--nav-h)' }}><div className="spinner" /></div>;
  if (!vendor) return <div className="empty-state" style={{ marginTop: 'var(--nav-h)', paddingTop: 80 }}><div className="empty-state-icon">❌</div><div className="empty-state-title">Vendor not found</div></div>;

  return (
    <div>
      {/* Dark hero banner */}
      <div className="vendor-hero">
        <div className="vendor-hero-inner">
          <div className="vendor-hero-logo">{vendor.initials || vendor.name?.slice(0, 2).toUpperCase()}</div>
          <div className="vendor-hero-info">
            {vendor.is_verified && <div className="vendor-hero-verified">✓ GST Verified Vendor</div>}
            <div className="vendor-hero-name">{vendor.name}</div>
            <div className="vendor-hero-meta">
              <div className="vendor-hero-meta-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {vendor.location}
              </div>
              {vendor.since_year && <div className="vendor-hero-meta-item">Est. {vendor.since_year}</div>}
              <div className="vendor-hero-meta-item">⭐ {vendor.rating?.toFixed(1)} ({vendor.review_count} reviews)</div>
              <div className="vendor-hero-meta-item">📦 {vendor.products?.length || 0} Products</div>
            </div>
          </div>
          <button className="btn-primary" style={{ marginLeft: 'auto', height: 44, alignSelf: 'flex-start', marginTop: 40 }} onClick={() => openRFQ()}>
            Request Quote
          </button>
        </div>
        <div className="vendor-tabs">
          <div className="vendor-tabs-inner">
            {['products', 'about'].map(tab => (
              <button key={tab} className={`vendor-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '48px auto', padding: '0 40px' }}>
        {activeTab === 'products' && (
          <>
            {/* Category filter */}
            {vendor.categories?.length > 0 && (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
                <button className={`area-pill ${!catFilter ? 'active' : ''}`} onClick={() => setCatFilter('')}>All</button>
                {vendor.categories.map((c: any) => (
                  <button key={c.id} className={`area-pill ${catFilter === c.slug ? 'active' : ''}`} onClick={() => setCatFilter(c.slug)}>{c.name}</button>
                ))}
              </div>
            )}
            {vendor.products?.length === 0 ? (
              <div className="empty-state"><div className="empty-state-icon">📦</div><div className="empty-state-title">No products yet</div></div>
            ) : (
              <div className="products-grid-4">
                {vendor.products?.map((p: any, i: number) => (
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
                        {p.base_price && <div style={{ color: 'var(--blue)', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 6 }}>₹{p.base_price?.toLocaleString()}</div>}
                        <div className="product-stars">{stars(p.rating)} <span>({p.review_count || 0})</span></div>
                      </div>
                    </Link>
                    <div className="product-body" style={{ paddingTop: 0 }}>
                      <div className="product-actions">
                        <button className="btn-rfq" onClick={() => openRFQ(p.id)}>Get Quote</button>
                        <Link to={`/products/${p.slug}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 36, padding: '0 14px', borderRadius: 9, fontSize: 13, fontWeight: 600, border: '1.5px solid var(--border)', color: 'var(--ink-2)', textDecoration: 'none' }}>Details</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'about' && (
          <div style={{ maxWidth: 680 }}>
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32, marginBottom: 24, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--ink)', marginBottom: 14 }}>About {vendor.name}</div>
              <p style={{ fontSize: 14, color: 'var(--ink-3)', lineHeight: 1.7 }}>{vendor.description || 'A verified industrial supplier in Ahmedabad.'}</p>
              {vendor.specialties?.length > 0 && (
                <div style={{ marginTop: 20 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink-2)', marginBottom: 10 }}>Specialties</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {vendor.specialties.map((s: string, i: number) => <span key={i} className="badge badge-blue">{s}</span>)}
                  </div>
                </div>
              )}
            </div>
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--ink)', marginBottom: 14 }}>Contact Info</div>
              {vendor.phone && <div style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--ink-3)' }}><span>📞</span>{vendor.phone}</div>}
              {vendor.email && <div style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--ink-3)' }}><span>✉</span>{vendor.email}</div>}
              {vendor.gst_number && <div style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--ink-3)' }}><span>📄</span>GST: {vendor.gst_number}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
