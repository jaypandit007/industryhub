import React, { useEffect, useState } from 'react';
import Hero from '../components/home/Hero';
import AreaFilter from '../components/home/AreaFilter';
import CategoryGrid from '../components/home/CategoryGrid';
import FeaturedProducts from '../components/home/FeaturedProducts';
import PopularVendors from '../components/home/PopularVendors';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StatsSection from '../components/home/StatsSection';
import { getCategories } from '../api/categories';
import { getFeaturedProducts } from '../api/products';
import { getVendors } from '../api/vendors';

export default function HomePage() {
  const [area, setArea] = useState('All Areas');
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
    getFeaturedProducts().then(setProducts).catch(console.error);
    getVendors().then(setVendors).catch(console.error);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [categories, products, vendors]);

  return (
    <>
      <Hero />
      <AreaFilter selected={area} onChange={setArea} />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={products} />
      <PopularVendors vendors={vendors} />
      <WhyChooseUs />
      <StatsSection />
    </>
  );
}
