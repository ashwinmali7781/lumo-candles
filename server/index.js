const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const productRoutes = require('./routes/products');
const newsletterRoutes = require('./routes/newsletter');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/newsletter', newsletterRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'Lumo Candles API running 🕯️' }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lumo-candles')
  .then(() => {
    console.log('✅ MongoDB connected');
    // Seed products on first run
    seedProducts();
    app.listen(PORT, () => console.log(`🕯️  Lumo server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('💡 Starting without DB (API will use mock data)');
    app.listen(PORT, () => console.log(`🕯️  Lumo server running on http://localhost:${PORT}`));
  });

// Seed initial products
async function seedProducts() {
  const Product = require('./models/Product');
  const count = await Product.countDocuments();
  if (count > 0) return;

  const products = [
    { name: 'Amber Dusk', notes: 'Sandalwood · Vanilla · Musk', price: 1290, tag: 'Bestseller', color: '#EDE0CC', burnTime: 75 },
    { name: 'Forest Bloom', notes: 'Cedarwood · Eucalyptus · Moss', price: 1190, tag: '', color: '#D8E8D0', burnTime: 70 },
    { name: 'Lavender Haze', notes: 'Lavender · Bergamot · Cashmere', price: 1390, tag: 'New', color: '#E8D8E8', burnTime: 80 },
    { name: 'Golden Hour', notes: 'Turmeric · Cardamom · Amber', price: 1490, tag: '', color: '#E8E0C8', burnTime: 80 },
  ];

  await Product.insertMany(products);
  console.log('🌱 Products seeded');
}
