import React, { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop',
];

function stars(n: number) {
  const full = Math.round(n || 4.5);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

interface Props { products: any[]; }

export default function FeaturedProducts({ products }: Props) {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const { openRFQ } = useUI();
  const { addItem } = useCart();
  const { showToast } = useUI();

  const visible = 4;
  const max = Math.max(0, products.length - visible);

  const slide = useCallback((dir: number) => {
    setIdx(i => Math.min(Math.max(i + dir, 0), max));
  }, [max]);

  React.useEffect(() => {
    if (!trackRef.current) return;
    const w = (trackRef.current.children[0] as HTMLElement)?.offsetWidth + 20 || 0;
    trackRef.current.style.transform = `translateX(-${idx * w}px)`;
  }, [idx, products]);

  const handleBuy = (p: any) => {
    addItem({ id: p.id, product_id: p.id, name: p.name, brand: p.brand, base_price: p.base_price || 0, quantity: 1, image_url: p.image_url });
    showToast(`${p.name} added to cart!`, '🛒');
  };

  return (
    <section id="featured" className="section">
      <div className="container">
        <div className="featured-header">
          <div>
            <div className="section-label">Handpicked Selection</div>
            <h2 className="section-title reveal">Featured Products</h2>
            <p className="section-sub reveal reveal-delay-1">Top-rated industrial parts from verified Ahmedabad suppliers.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Link to="/products" className="view-all-link">View All</Link>
            <div className="slider-controls">
              <button className="slider-btn" disabled={idx === 0} onClick={() => slide(-1)}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </button>
              <button className="slider-btn" disabled={idx >= max} onClick={() => slide(1)}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>
        <div className="products-track-wrap">
          <div className="products-track" ref={trackRef}>
            {products.map((p, i) => (
              <div className="product-card" key={p.id || i}>
                <Link to={`/products/${p.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div className="product-img-wrap">
                    <img src={p.image_url || FALLBACK_IMGS[i % FALLBACK_IMGS.length]} alt={p.name} loading="lazy" />
                    <div className="product-badges">
                      {p.stock_status === 'in_stock' && <span className="badge badge-green">✓ In Stock</span>}
                      {p.moq && <span className="badge badge-blue">MOQ: {p.moq} {p.moq_unit || 'pcs'}</span>}
                      {p.is_featured && <span className="badge badge-orange">Best Seller</span>}
                    </div>
                  </div>
                  <div className="product-body">
                    <div className="product-brand">{p.brand || p.vendor_name}</div>
                    <div className="product-name">{p.name}</div>
                    {p.description && <div className="product-spec">{p.description.slice(0, 60)}</div>}
                    <div className="product-stars">
                      {stars(p.rating)} <span>({p.review_count || 0} reviews)</span>
                    </div>
                  </div>
                </Link>
                <div className="product-body" style={{ paddingTop: 0 }}>
                  <div className="product-actions">
                    <button className="btn-rfq" onClick={() => openRFQ(p.id)}>Get Quote</button>
                    <button className="btn-buy" onClick={() => handleBuy(p)}>Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
