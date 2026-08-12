import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="logo" style={{ marginBottom: 0 }}>
              <div className="logo-mark" />
              <span className="logo-text">Industry<span>Hub</span></span>
            </Link>
            <p className="footer-tagline">Ahmedabad's most trusted B2B industrial marketplace. Connecting factories, workshops, and buyers across Gujarat's largest manufacturing corridor.</p>
            <div className="footer-social">
              <a className="social-btn" href="#" title="LinkedIn">in</a>
              <a className="social-btn" href="#" title="Twitter">𝕏</a>
              <a className="social-btn" href="#" title="WhatsApp">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a className="social-btn" href="#" title="YouTube">▶</a>
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <div className="footer-col-title">Marketplace</div>
            <div className="footer-links">
              <Link to="/products">Browse Products</Link>
              <Link to="/categories">All Categories</Link>
              <Link to="/vendors">Vendor Directory</Link>
              <Link to="/" onClick={() => setTimeout(() => { const el = document.querySelector('.btn-primary'); (el as HTMLButtonElement)?.click(); }, 100)}>Request a Quote</Link>
              <Link to="/products">New Arrivals</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <div className="footer-col-title">Company</div>
            <div className="footer-links">
              <a href="#">About Us</a>
              <a href="#">Become a Vendor</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-contact-item">
              <span className="footer-contact-item-icon">📍</span>
              <span>Industry Hub Pvt. Ltd.<br />Vatva GIDC, Ahmedabad – 382445<br />Gujarat, India</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-item-icon">📞</span>
              <span>+91 79 4000 1234</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-item-icon">✉</span>
              <span>hello@industryhub.in</span>
            </div>
            <div style={{ marginTop: 20 }}>
              <div className="footer-ind-note">🏭 Serving Ahmedabad's Industrial Corridor</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">© 2025 Industry Hub Pvt. Ltd. All rights reserved.</div>
          <div className="footer-belt">Privacy Policy · Terms of Service · GST: 24AAAAI0000A1Z0</div>
        </div>
      </div>
    </footer>
  );
}
