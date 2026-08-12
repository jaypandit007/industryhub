import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const CAT_IMGS: Record<string, string> = {
  pneumatics: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop',
  motors: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=250&fit=crop',
  fasteners: 'https://images.unsplash.com/photo-1569154941061-e231b4aa8ebb?w=400&h=250&fit=crop',
  cnc: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop',
  bearings: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=250&fit=crop',
  automation: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop',
  sensors: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop',
  packaging: 'https://images.unsplash.com/photo-1565437347416-c9abb57cfd87?w=400&h=250&fit=crop',
};

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop';

function getImg(cat: any) {
  const slug = (cat.slug || '').toLowerCase();
  for (const key of Object.keys(CAT_IMGS)) {
    if (slug.includes(key)) return CAT_IMGS[key];
  }
  return FALLBACK_IMG;
}

interface Props { categories: any[]; }

export default function CategoryGrid({ categories }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <section id="categories" className="section" ref={sectionRef}>
      <div className="container">
        <div className="categories-header">
          <div>
            <div className="section-label">Browse by Category</div>
            <h2 className="section-title">Shop Industrial<br />Categories</h2>
          </div>
          <Link to="/categories" className="view-all-link">
            View All Categories
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
        <div className="cat-grid">
          {categories.slice(0, 8).map((cat, i) => (
            <Link to={`/categories/${cat.slug}`} key={cat.id || i} className={`cat-card reveal ${i > 0 ? `reveal-delay-${Math.min(i, 6)}` : ''}`}>
              <div className="cat-img-wrap">
                <img src={getImg(cat)} alt={cat.name} loading="lazy" />
                <div className="cat-overlay" />
              </div>
              <div className="cat-body">
                <div className="cat-name">{cat.name}</div>
                <div className="cat-count">{cat.sku_count?.toLocaleString() || '0'}+ Products</div>
                <div className="cat-explore">
                  <span className="cat-explore-text">Explore</span>
                  <span className="cat-arrow">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
