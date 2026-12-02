// Assignment 8: Product Management System (Validation + Error Handling Middleware + HTML)
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Smartphone', category: 'Electronics', price: 25000 },
  { id: 2, name: 'Headphones', category: 'Audio', price: 2500 },
];

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

function validateProduct(req, res, next) {
  const { name, category, price } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return next(new AppError('Valid product name is required', 400));
  }
  if (!category || typeof category !== 'string' || !category.trim()) {
    return next(new AppError('Valid product category is required', 400));
  }
  if (price === undefined || isNaN(Number(price)) || Number(price) <= 0) {
    return next(new AppError('Price must be a positive number', 400));
  }
  next();
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'product.html'));
});

app.get('/api/products', (req, res) => {
  res.status(200).json({ message: 'Products fetched', data: products });
});

app.get('/api/products/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid product ID', 400));
  const product = products.find((p) => p.id === id);
  if (!product) return next(new AppError('Product not found', 404));
  res.status(200).json({ message: 'Product fetched', data: product });
});

app.post('/api/products', validateProduct, (req, res) => {
  const { id, name, category, price } = req.body;
  const newProduct = {
    id: id !== undefined ? Number(id) : products.length ? products[products.length - 1].id + 1 : 1,
    name: name.trim(),
    category: category.trim(),
    price: Number(price),
  };
  products.push(newProduct);
  res.status(201).json({ message: 'Product created', data: newProduct });
});

app.put('/api/products/:id', validateProduct, (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid product ID', 400));
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return next(new AppError('Product not found', 404));
  products[index] = {
    id,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    price: Number(req.body.price),
  };
  res.status(200).json({ message: 'Product replaced', data: products[index] });
});

app.patch('/api/products/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid product ID', 400));
  const product = products.find((p) => p.id === id);
  if (!product) return next(new AppError('Product not found', 404));

  if (req.body.price !== undefined && (isNaN(Number(req.body.price)) || Number(req.body.price) <= 0)) {
    return next(new AppError('Price must be a positive number', 400));
  }
  if (req.body.name !== undefined) product.name = String(req.body.name).trim();
  if (req.body.category !== undefined) product.category = String(req.body.category).trim();
  if (req.body.price !== undefined) product.price = Number(req.body.price);
  res.status(200).json({ message: 'Product updated', data: product });
});

app.delete('/api/products/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid product ID', 400));
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return next(new AppError('Product not found', 404));
  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ message: 'Product deleted', data: deleted });
});

// 404 handler for unknown routes
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Product Server (with validation & error middleware) running on port ${PORT}`);
});
