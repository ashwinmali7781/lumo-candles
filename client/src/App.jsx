import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Products from './components/Products';
import About from './components/About';
import Values from './components/Values';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://lumo-candles.onrender.com')
      .then(r => r.json())
      .then(data => { if (data.success) setProducts(data.products); })
      .catch(() => {
        // Fallback mock data if server not running
        setProducts([
          { _id: '1', name: 'Amber Dusk', notes: 'Sandalwood · Vanilla · Musk', price: 1290, tag: 'Bestseller', color: '#EDE0CC', burnTime: 75 },
          { _id: '2', name: 'Forest Bloom', notes: 'Cedarwood · Eucalyptus · Moss', price: 1190, tag: '', color: '#D8E8D0', burnTime: 70 },
          { _id: '3', name: 'Lavender Haze', notes: 'Lavender · Bergamot · Cashmere', price: 1390, tag: 'New', color: '#E8D8E8', burnTime: 80 },
          { _id: '4', name: 'Golden Hour', notes: 'Turmeric · Cardamom · Amber', price: 1490, tag: '', color: '#E8E0C8', burnTime: 80 },
        ]);
      });
  }, []);

  const handleAddToCart = () => setCartCount(c => c + 1);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero />
      <Marquee />
      <Products products={products} onAddToCart={handleAddToCart} />
      <About />
      <Values />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
