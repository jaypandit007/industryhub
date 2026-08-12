import React, { useEffect, useRef, useState } from 'react';

const STATS = [
  { target: 500, label: 'Verified Vendors' },
  { target: 10000, label: 'Products Listed' },
  { target: 2000, label: 'RFQs Processed' },
  { target: 50, label: 'Industrial Zones' },
];

function useCountUp(target: number, started: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);
  return count;
}

function StatItem({ target, label }: { target: number; label: string }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(target, started);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{count.toLocaleString()}<span className="stat-accent">+</span></div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s, i) => <StatItem key={i} target={s.target} label={s.label} />)}
        </div>
      </div>
    </section>
  );
}
