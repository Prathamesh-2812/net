// Assignment 12: Product Management REST API with MongoDB & Mongoose
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/collegeDB';

app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB: collegeDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
  },
  { timestamps: true, collection: 'products' }
);

const Product = mongoose.model('Product', productSchema);

// Helper to match either numeric `id` or MongoDB `_id`
function buildIdFilter(param) {
  if (!isNaN(Number(param))) return { id: Number(param) };
  if (mongoose.Types.ObjectId.isValid(param)) return { _id: param };
  return null;
}

// POST /api/products - Add a product
app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: 'Product added', data: product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/products - Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ message: 'Products fetched', data: products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id - Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const filter = buildIdFilter(req.params.id);
    if (!filter) return res.status(400).json({ message: 'Invalid product ID' });
    const product = await Product.findOne(filter);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ message: 'Product fetched', data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/products/:id - Update product
app.put('/api/products/:id', async (req, res) => {
  try {
    const filter = buildIdFilter(req.params.id);
    if (!filter) return res.status(400).json({ message: 'Invalid product ID' });
    const updated = await Product.findOneAndUpdate(filter, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ message: 'Product updated', data: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id - Delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const filter = buildIdFilter(req.params.id);
    if (!filter) return res.status(400).json({ message: 'Invalid product ID' });
    const deleted = await Product.findOneAndDelete(filter);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ message: 'Product deleted', data: deleted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
