import React from 'react';
import './Products.css';

export default function Products({ products, onAddToCart }) {
  return (
    <section className="products-section" id="products">
      <div className="section-header">
        <div>
          <div className="section-label">Featured Collection</div>
          <h2 className="section-title">Our <em>bestsellers</em></h2>
        </div>
        <a href="#" className="view-all">View all →</a>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAdd={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  const { name, notes, price, tag, color } = product;

  return (
    <div className="product-card">
      <div className="product-img" style={{ background: color }}>
        <div className="candle-preview">
          <div className="p-flame-outer" />
          <div className="p-flame-inner" />
          <div className="p-wick" />
          <div className="p-body" style={{ background: `linear-gradient(90deg, ${shade(color, -15)}, ${color}, ${shade(color, -25)})` }} />
        </div>
        {tag && <span className="product-tag">{tag}</span>}
      </div>
      <div className="product-info">
        <div className="product-name">{name}</div>
        <div className="product-notes">{notes}</div>
        <div className="product-footer">
          <span className="product-price">₹{price.toLocaleString('en-IN')}</span>
          <button className="add-btn" onClick={onAdd} aria-label={`Add ${name} to cart`}>+</button>
        </div>
      </div>
    </div>
  );
}

function shade(hex, pct) {
  const num = parseInt(hex.replace('#',''), 16);
  const amt = Math.round(2.55 * pct);
  const R = Math.min(255, Math.max(0, (num >> 16) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
  return `rgb(${R},${G},${B})`;
}
