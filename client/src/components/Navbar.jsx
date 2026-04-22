import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ cartCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <span className="logo">Lum<em>o</em></span>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {['Shop', 'Collections', 'Our Story', 'Gifting', 'Journal'].map(link => (
          <li key={link}><a href="#" onClick={() => setMenuOpen(false)}>{link}</a></li>
        ))}
      </ul>

      <div className="nav-right">
        <button className="cart-btn" aria-label="Open cart">
          <span className="cart-dot" />
          Bag ({cartCount})
        </button>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
