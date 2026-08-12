import React from 'react';

const WHY = [
  { icon: '🏭', title: 'Local Vendor Network', desc: '500+ verified suppliers across Vatva, Naroda, Odhav, and Kathwada. Source faster without long supply chains.' },
  { icon: '⚡', title: 'Fast Industrial Delivery', desc: "Same-day and next-day delivery within Ahmedabad's GIDC zones. Minimal downtime for your production floor." },
  { icon: '📋', title: 'MOQ + RFQ Support', desc: 'Buy in small MOQs or request bulk quotes. Our RFQ system connects you to the right supplier within hours.' },
  { icon: '✅', title: 'Verified Suppliers Only', desc: 'Every vendor is GST-verified, factory-audited, and rated by real buyers. Zero counterfeit risk.' },
  { icon: '💼', title: 'True B2B Pricing', desc: 'Exclusive business pricing, credit terms, and volume discounts — no retail markups, no hidden fees.' },
  { icon: '🔧', title: 'Technical Support', desc: 'Our application engineers help you spec the right product. Drawing review, tolerance consultation, and more.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 0' }}>
          <div className="section-label">Why Industry Hub</div>
          <h2 className="section-title reveal">Built for Ahmedabad's<br />Industrial Ecosystem</h2>
          <p className="section-sub reveal reveal-delay-1" style={{ margin: '12px auto 0', textAlign: 'center' }}>
            Everything a factory, CNC workshop, or maintenance team needs — in one seamless platform.
          </p>
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <div key={i} className={`why-card reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
              <div className="why-icon">{w.icon}</div>
              <div className="why-title">{w.title}</div>
              <div className="why-desc">{w.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
