import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';

const FLOAT_CARDS = [
  { cls: 'hcard-main', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=250&fit=crop', name: 'AC Servo Motor 2kW', meta: 'Siemens · SIMOTICS Series', price: '₹ 18,500', stars: '★★★★★', tags: [{ text: 'MOQ: 1 Unit', blue: true }, { text: 'Delivery Available', blue: false }], showRfq: true },
  { cls: 'hcard-a', img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop', name: 'Carbide End Mill', meta: 'Kennametal', stars: '★★★★☆', tags: [{ text: 'MOQ: 5 pcs', blue: true }] },
  { cls: 'hcard-b', img: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=300&h=200&fit=crop', name: 'Deep Groove Bearing', meta: 'SKF · 6205-2RS', stars: '★★★★★', tags: [{ text: 'MOQ: 10 pcs', blue: true }] },
  { cls: 'hcard-c', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=180&fit=crop', name: 'Pneumatic Cylinder', meta: 'SMC', tags: [{ text: 'In Stock', blue: true }] },
  { cls: 'hcard-d', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=180&fit=crop', name: 'Linear Guide Rail', meta: 'HIWIN · HGR20', tags: [{ text: 'RFQ Ready', blue: true }] },
];

export default function Hero() {
  const { openRFQ } = useUI();
  const navigate = useNavigate();

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-grid-lines" />
      <div className="hero-inner">
        {/* Left Copy */}
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            Ahmedabad's #1 Industrial B2B Marketplace
          </div>
          <h1 className="hero-title">
            Industrial<br />
            Buying<br />
            <span className="accent">Reimagined.</span>
          </h1>
          <p className="hero-desc">
            Connect with verified suppliers across Vatva, Naroda, Odhav and Kathwada. Source parts, request quotes, and streamline your procurement — all in one place.
          </p>
          <div className="hero-cta">
            <button className="btn-hero-primary" onClick={() => navigate('/products')}>
              Explore Products
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn-hero-secondary" onClick={() => openRFQ()}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Request Quote
            </button>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item"><span className="hero-trust-icon">✓</span>500+ Verified Vendors</div>
            <div className="hero-trust-sep" />
            <div className="hero-trust-item"><span className="hero-trust-icon">✓</span>MOQ Flexible</div>
            <div className="hero-trust-sep" />
            <div className="hero-trust-item"><span className="hero-trust-icon">✓</span>Same-Day RFQ</div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="hero-card-grid">
            {FLOAT_CARDS.map((card, i) => (
              <div key={i} className={`hcard ${card.cls}`}>
                <img className="hcard-img" src={card.img} alt={card.name} />
                <div className="hcard-body">
                  <div className="hcard-name">{card.name}</div>
                  <div className="hcard-meta">{card.meta}</div>
                  {card.stars && <div className="hcard-stars">{card.stars}</div>}
                  {card.price && <div className="hcard-price">{card.price}</div>}
                  <div className="hcard-badges">
                    {card.tags?.map((t, j) => (
                      <span key={j} className={`hcard-tag ${t.blue ? 'blue' : ''}`}>{t.text}</span>
                    ))}
                  </div>
                  {card.showRfq && <button className="hcard-rfq" onClick={() => openRFQ()}>Request Quote</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
