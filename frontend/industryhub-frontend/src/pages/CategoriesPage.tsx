import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../api/categories';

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
const FALLBACK = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop';

function getImg(cat: any) {
  const slug = (cat.slug || '').toLowerCase();
  for (const key of Object.keys(CAT_IMGS)) { if (slug.includes(key)) return CAT_IMGS[key]; }
  return FALLBACK;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-breadcrumb"><Link to="/">Home</Link><span className="page-breadcrumb-sep">›</span><span>Categories</span></div>
          <div className="page-title">All Categories</div>
          <div className="page-desc">Browse {categories.length}+ industrial categories across our marketplace</div>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '48px auto', padding: '0 40px' }}>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="cat-grid">
            {categories.map((cat, i) => (
              <Link key={cat.id || i} to={`/categories/${cat.slug}`} className="cat-card">
                <div className="cat-img-wrap">
                  <img src={getImg(cat)} alt={cat.name} loading="lazy" />
                  <div className="cat-overlay" />
                </div>
                <div className="cat-body">
                  <div className="cat-name">{cat.name}</div>
                  <div className="cat-count">{cat.sku_count?.toLocaleString() || 0}+ Products</div>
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
        )}
      </div>
    </>
  );
}
