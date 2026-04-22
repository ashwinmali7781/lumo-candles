const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  notes: { type: String },
  price: { type: Number, required: true },
  tag: { type: String, default: '' },
  color: { type: String, default: '#EDE0CC' },
  burnTime: { type: Number, default: 70 },
  inStock: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
