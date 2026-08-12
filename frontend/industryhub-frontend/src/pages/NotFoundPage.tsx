import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', textAlign: 'center', background: 'var(--surface)' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(80px, 15vw, 160px)', fontWeight: 800, color: 'var(--surface-3)', lineHeight: 1, marginBottom: 24 }}>404</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: 12 }}>Page Not Found</div>
      <div style={{ fontSize: 15, color: 'var(--ink-4)', maxWidth: 360, marginBottom: 36, lineHeight: 1.6 }}>The page you're looking for doesn't exist or has been moved.</div>
      <div style={{ display: 'flex', gap: 14 }}>
        <Link to="/" className="btn-hero-primary" style={{ textDecoration: 'none' }}>Go Home</Link>
        <Link to="/products" className="btn-hero-secondary" style={{ textDecoration: 'none' }}>Browse Products</Link>
      </div>
    </div>
  );
}
