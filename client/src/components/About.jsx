import React from 'react';
import CandleFlame from './CandleFlame';
import './About.css';

export default function About() {
  return (
    <section className="about">
      <div className="about-img">
        <div className="candle-scene">
          <CandleFlame size="medium" color="#C8B890" delay={0} />
          <CandleFlame size="small"  color="#D8C8A8" delay={0.4} />
          <CandleFlame size="large"  color="#B8C8C0" delay={0.8} />
        </div>
      </div>

      <div className="about-content">
        <div className="section-label">Our Story</div>
        <blockquote className="about-quote">
          "We make candles the way grandmother made tea — slowly, with love, and never rushed."
        </blockquote>
        <p className="about-body">
          Lumo was born in a small kitchen in 2019 when founder Priya Sharma couldn't find candles
          that felt truly clean — no synthetic fillers, no cheap wax, no shortcuts. Every Lumo candle
          is hand-poured in small batches using 100% natural soy wax, cotton wicks, and botanicals
          she sources herself from trusted farms across India.
        </p>
        <a href="#" className="about-link">Read our story →</a>
      </div>
    </section>
  );
}
