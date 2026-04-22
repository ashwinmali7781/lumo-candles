import React from 'react';
import './Marquee.css';

const items = [
  'Handpoured with intention','Natural soy wax','Clean burning fragrances',
  'Sustainable packaging','60–80 hour burn time','Cruelty free & vegan',
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}<span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
