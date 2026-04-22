import React from 'react';
import CandleFlame from './CandleFlame';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow fade-in">Handcrafted in small batches</div>
        <h1 className="hero-headline fade-in-2">
          Light that<br /><em>transforms</em><br />any room
        </h1>
        <p className="hero-sub fade-in-3">
          Slow-poured soy candles made with ethically sourced botanicals
          and essential oils. Every flame tells a story.
        </p>
        <a href="#products" className="hero-cta fade-in-3">Shop the Collection</a>
      </div>

      <div className="hero-right">
        <div className="hero-visual">
          <CandleFlame size="large" color="#EDE0CC" />
          <div className="hero-badge">
            <div className="badge-num">100%</div>
            <div className="badge-text">Natural Soy Wax</div>
          </div>
        </div>
      </div>
    </section>
  );
}
