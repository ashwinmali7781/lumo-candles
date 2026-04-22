const express = require('express');
const router = express.Router();

// Mock data fallback (when MongoDB is not connected)
const mockProducts = [
  { _id: '1', name: 'Amber Dusk', notes: 'Sandalwood · Vanilla · Musk', price: 1290, tag: 'Bestseller', color: '#EDE0CC', burnTime: 75, inStock: true },
  { _id: '2', name: 'Forest Bloom', notes: 'Cedarwood · Eucalyptus · Moss', price: 1190, tag: '', color: '#D8E8D0', burnTime: 70, inStock: true },
  { _id: '3', name: 'Lavender Haze', notes: 'Lavender · Bergamot · Cashmere', price: 1390, tag: 'New', color: '#E8D8E8', burnTime: 80, inStock: true },
  { _id: '4', name: 'Golden Hour', notes: 'Turmeric · Cardamom · Amber', price: 1490, tag: '', color: '#E8E0C8', burnTime: 80, inStock: true },
];

let Product;
try { Product = require('../models/Product'); } catch (e) { Product = null; }

// GET all products
router.get('/', async (req, res) => {
  try {
    if (Product) {
      const products = await Product.find({ inStock: true });
      return res.json({ success: true, products });
    }
    res.json({ success: true, products: mockProducts });
  } catch (err) {
    res.json({ success: true, products: mockProducts });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    if (Product) {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, product });
    }
    const product = mockProducts.find(p => p._id === req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
