import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getVendors } from '../api/vendors';

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

export default function VendorsPage() {
  const [vendors, setVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVendors().then(setVendors).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-breadcrumb"><Link to="/">Home</Link><span className="page-breadcrumb-sep">›</span><span>Vendors</span></div>
          <div className="page-title">Vendor Directory</div>
          <div className="page-desc">Discover {vendors.length}+ verified industrial suppliers across Ahmedabad's GIDC zones</div>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '48px auto', padding: '0 40px' }}>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="vendors-grid">
            {vendors.map((v, i) => (
              <div key={v.id || i} className="vendor-card">
                <div className="vendor-logo-wrap">{v.initials || v.name?.slice(0, 2).toUpperCase()}</div>
                <div className="vendor-name">{v.name}</div>
                <div className="vendor-area">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {v.location || 'Ahmedabad'}
                </div>
                <div className="vendor-specialty">{(v.specialties || []).slice(0, 3).join(', ') || 'Industrial Supplier'}</div>
                <div className="vendor-meta">
                  {v.is_verified && <span className="badge badge-blue">✓ Verified</span>}
                  <span className="badge badge-green">↗ Delivery</span>
                  {v.product_count > 0 && <span className="badge" style={{ background: 'var(--surface-3)', color: 'var(--ink-3)' }}>{v.product_count} Products</span>}
                </div>
                <div className="vendor-stars">
                  <span className="stars">{stars(v.rating)}</span>
                  <span>{v.rating?.toFixed(1) || '4.5'} · {v.review_count || 0} reviews</span>
                </div>
                <Link to={`/vendors/${v.slug}`}>
                  <button className="btn-vendor">Visit Vendor →</button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
