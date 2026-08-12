import React from 'react';
import { Link } from 'react-router-dom';
import { useUI } from '../../context/UIContext';

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

interface Props { vendors: any[]; }

export default function PopularVendors({ vendors }: Props) {
  const { showToast } = useUI();
  return (
    <section id="vendors" className="section">
      <div className="container">
        <div className="vendors-header">
          <div>
            <div className="section-label">Verified Suppliers</div>
            <h2 className="section-title reveal">Popular Vendors</h2>
            <p className="section-sub reveal reveal-delay-1">Trusted industrial suppliers from Ahmedabad's biggest manufacturing zones.</p>
          </div>
          <Link to="/vendors" className="view-all-link">All Vendors →</Link>
        </div>
        <div className="vendors-grid">
          {vendors.slice(0, 4).map((v, i) => (
            <div className={`vendor-card reveal ${i > 0 ? `reveal-delay-${i}` : ''}`} key={v.id || i}>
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
      </div>
    </section>
  );
}
