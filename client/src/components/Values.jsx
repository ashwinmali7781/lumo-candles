import React from 'react';
import './Values.css';

const values = [
  {
    title: 'Handmade Always',
    text: 'Every candle is poured by hand in small batches of 20 — never mass produced, never rushed.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="18" stroke="#9C7A61" strokeWidth="1.5" />
        <path d="M24 14L24 10M24 38L24 34M14 24L10 24M38 24L34 24" stroke="#9C7A61" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="6" stroke="#3D2B1F" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="2" fill="#3D2B1F" />
      </svg>
    ),
  },
  {
    title: '100% Natural',
    text: 'Pure soy wax, cotton wicks, and essential oil blends. Nothing synthetic ever enters our studio.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 8C18 16 12 20 12 28C12 34 17.4 40 24 40C30.6 40 36 34 36 28C36 20 30 16 24 8Z" stroke="#9C7A61" strokeWidth="1.5" />
        <path d="M24 18C21 22 19 25 19 29C19 31.8 21.2 34 24 34C26.8 34 29 31.8 29 29C29 25 27 22 24 18Z" fill="#D9CBAF" opacity="0.7"/>
      </svg>
    ),
  },
  {
    title: 'Long-Lasting Glow',
    text: 'Up to 80 hours of clean, even burn per candle. Designed to become a ritual, not a one-time treat.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 36L24 12L36 36" stroke="#9C7A61" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 28L32 28" stroke="#3D2B1F" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="12" r="3" fill="#9C7A61"/>
      </svg>
    ),
  },
];

export default function Values() {
  return (
    <section className="values">
      <div className="values-grid">
        {values.map((v, i) => (
          <div className="value-item" key={i}>
            <div className="value-icon">{v.icon}</div>
            <h3 className="value-title">{v.title}</h3>
            <p className="value-text">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
