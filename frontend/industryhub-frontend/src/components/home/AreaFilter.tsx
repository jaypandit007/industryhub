import React from 'react';

const AREAS = ['All Areas', 'Vatva', 'Kathwada', 'Naroda', 'Odhav', 'Changodar', 'Sanand', 'Bavla', 'Ramol'];

interface Props { selected: string; onChange: (a: string) => void; }

export default function AreaFilter({ selected, onChange }: Props) {
  return (
    <section id="area-filter">
      <div className="container">
        <div className="area-filter-inner">
          <span className="area-label">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Industrial Zone
          </span>
          {AREAS.map(area => (
            <button key={area} className={`area-pill ${selected === area ? 'active' : ''}`} onClick={() => onChange(area)}>
              {area}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
