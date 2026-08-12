import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { getSuggestions } from '../../api/search';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<{ type: string; label: string; slug: string }[]>([]);
  const [showDrop, setShowDrop] = useState(false);
  const { openRFQ, openAuth, openCart } = useUI();
  const { count } = useCart();
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    if (query.length < 2) { setSuggestions([]); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await getSuggestions(query);
        setSuggestions(res.slice(0, 8));
        setShowDrop(true);
      } catch { setSuggestions([]); }
    }, 280);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDrop(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) { navigate(`/search?q=${encodeURIComponent(query.trim())}`); setShowDrop(false); }
  };

  const handleSuggestion = (s: { type: string; slug: string }) => {
    setShowDrop(false);
    setQuery('');
    if (s.type === 'category') navigate(`/categories/${s.slug}`);
    else navigate(`/products/${s.slug}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('ih_token');
    setUser(null);
  };

  return (
    <header id="site-header" className={scrolled ? 'scrolled' : ''}>
      <nav className="nav-inner">
        {/* Logo */}
        <Link to="/" className="logo">
          <div className="logo-mark" />
          <span className="logo-text">Industry<span>Hub</span></span>
        </Link>

        {/* Search */}
        <div className="nav-search" ref={searchRef}>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search Industrial Parts, Brands, Categories..."
              value={query}
              onChange={e => { setQuery(e.target.value); setShowDrop(true); }}
              onFocus={() => suggestions.length > 0 && setShowDrop(true)}
            />
            <span className="nav-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
          </form>
          {showDrop && suggestions.length > 0 && (
            <div className="search-dropdown">
              {suggestions.map((s, i) => (
                <button key={i} className="search-dropdown-item" onClick={() => handleSuggestion(s)}>
                  <span style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em', minWidth: 56 }}>
                    {s.type}
                  </span>
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/account" className="btn-ghost">My Account</Link>
              <button className="btn-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn-ghost" onClick={openAuth}>Vendor Login</button>
              <button className="btn-ghost" onClick={openAuth}>Customer Login</button>
            </>
          )}
          <button className="btn-primary" onClick={() => openRFQ()}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            Request Quote
          </button>
          <button className="cart-btn" onClick={openCart} aria-label="Cart">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {count > 0 && <span className="cart-badge">{count > 9 ? '9+' : count}</span>}
          </button>
        </div>
      </nav>
    </header>
  );
}
