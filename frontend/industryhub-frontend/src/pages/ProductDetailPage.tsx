import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug } from '../api/products';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';

function stars(n: number) { const f = Math.round(n || 4); return '★'.repeat(f) + '☆'.repeat(5 - f); }

const FALLBACK_IMGS = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
];

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const { openRFQ, showToast } = useUI();
  const { addItem } = useCart();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getProductBySlug(slug).then(setProduct).catch(console.error).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading-wrap" style={{ marginTop: 'var(--nav-h)' }}><div className="spinner" /><span>Loading product...</span></div>;
  if (!product) return (
    <div className="empty-state" style={{ marginTop: 'var(--nav-h)', paddingTop: 80 }}>
      <div className="empty-state-icon">❌</div>
      <div className="empty-state-title">Product not found</div>
      <Link to="/products" className="btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>Browse Products</Link>
    </div>
  );

  const imgs = product.images?.length > 0 ? product.images.map((im: any) => im.image_url) : FALLBACK_IMGS;
  const stockStatus = product.stock_status === 'in_stock' ? 'in-stock' : product.stock_status === 'out_of_stock' ? 'out' : 'rfq';

  return (
    <div style={{ marginTop: 'var(--nav-h)' }}>
      <div className="product-detail-layout">
        {/* Breadcrumb */}
        <div className="page-breadcrumb" style={{ marginBottom: 32 }}>
          <Link to="/">Home</Link>
          <span className="page-breadcrumb-sep">›</span>
          <Link to="/products">Products</Link>
          {product.categories && <><span className="page-breadcrumb-sep">›</span><Link to={`/categories/${product.categories.slug}`}>{product.categories.name}</Link></>}
          <span className="page-breadcrumb-sep">›</span>
          <span>{product.name}</span>
        </div>

        <div className="product-detail-grid">
          {/* Gallery */}
          <div className="product-gallery">
            <img className="product-main-img" src={imgs[activeImg] || imgs[0]} alt={product.name} />
            {imgs.length > 1 && (
              <div className="product-thumbnails">
                {imgs.slice(0, 4).map((img: string, i: number) => (
                  <img key={i} className={`product-thumb ${activeImg === i ? 'active' : ''}`} src={img} alt="" onClick={() => setActiveImg(i)} />
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-detail-info">
            <div className="product-detail-brand">{product.brand}</div>
            <div className="product-detail-name">{product.name}</div>
            <div className="product-detail-stars">
              <span className="stars">{stars(product.rating)}</span>
              <span className="rating-val">{product.rating?.toFixed(1) || '4.5'}</span>
              <span className="review-count">({product.review_count || 0} reviews)</span>
            </div>

            <div className={`product-detail-stock ${stockStatus}`}>
              {stockStatus === 'in-stock' && '✓ In Stock'}
              {stockStatus === 'out' && '✕ Out of Stock'}
              {stockStatus === 'rfq' && '📋 Available on RFQ'}
            </div>

            <div className="product-detail-price-box">
              <div className="product-detail-price-label">Base Price</div>
              <div className="product-detail-price">₹{product.base_price?.toLocaleString() || 'On Request'}</div>
              {product.moq && <div className="product-detail-moq">MOQ: {product.moq} {product.moq_unit || 'units'}</div>}
            </div>

            <div className="product-detail-actions">
              <button className="btn-detail-rfq" onClick={() => openRFQ(product.id)}>
                📋 Request Quote
              </button>
              <button className="btn-detail-cart" onClick={() => { addItem({ id: product.id, product_id: product.id, name: product.name, brand: product.brand, base_price: product.base_price || 0, quantity: 1, image_url: imgs[0] }); showToast('Added to cart!', '🛒'); }}>
                Add to Cart
              </button>
            </div>

            {/* Vendor Info */}
            {product.vendors && (
              <div style={{ background: 'var(--surface-2)', borderRadius: 'var(--radius-md)', padding: '16px 20px', marginBottom: 24 }}>
                <div style={{ fontSize: 12, color: 'var(--ink-4)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Sold By</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--blue)' }}>
                    {product.vendors.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <Link to={`/vendors/${product.vendors.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{product.vendors.name}</Link>
                    <div style={{ fontSize: 12, color: 'var(--ink-4)', marginTop: 2 }}>{product.vendors.location}</div>
                  </div>
                  {product.vendors.is_verified && <span className="badge badge-blue" style={{ marginLeft: 'auto' }}>✓ Verified</span>}
                </div>
              </div>
            )}

            {/* Specs */}
            {product.specs?.length > 0 && (
              <div className="specs-section">
                <div className="specs-title">Specifications</div>
                <table className="specs-table">
                  <tbody>
                    {product.specs.map((s: any) => (
                      <tr key={s.id}>
                        <td>{s.spec_name}</td>
                        <td>{s.spec_value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Price Tiers */}
        {product.price_tiers?.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <div className="specs-title">Volume Pricing</div>
            <table className="price-tiers-table">
              <thead><tr><th>Min Qty</th><th>Price / Unit</th><th>Savings</th></tr></thead>
              <tbody>
                {product.price_tiers.map((t: any) => (
                  <tr key={t.id}>
                    <td>{t.min_quantity}+ units</td>
                    <td>₹{t.price_per_unit?.toLocaleString()}</td>
                    <td style={{ color: 'var(--success)', fontWeight: 600 }}>
                      {product.base_price && Math.round((1 - t.price_per_unit / product.base_price) * 100) > 0
                        ? `${Math.round((1 - t.price_per_unit / product.base_price) * 100)}% off`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Related */}
        {product.related?.length > 0 && (
          <div>
            <div className="specs-title" style={{ marginBottom: 24 }}>Related Products</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
              {product.related.slice(0, 4).map((r: any, i: number) => (
                <Link key={r.id} to={`/products/${r.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="product-card">
                    <div className="product-img-wrap">
                      <img src={r.image_url || FALLBACK_IMGS[i % FALLBACK_IMGS.length]} alt={r.name} />
                    </div>
                    <div className="product-body">
                      <div className="product-brand">{r.brand}</div>
                      <div className="product-name">{r.name}</div>
                      {r.base_price && <div style={{ fontFamily: 'var(--font-display)', color: 'var(--blue)', fontWeight: 700 }}>₹{r.base_price?.toLocaleString()}</div>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
