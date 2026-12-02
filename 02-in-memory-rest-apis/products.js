// Assignment 4: Products Management REST API
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000 },
  { id: 2, name: 'Mouse', category: 'Accessories', price: 500 },
  { id: 3, name: 'Keyboard', category: 'Accessories', price: 1200 },
];

// GET all products
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.status(200).json(product);
});

// POST add a new product
app.post('/api/products', (req, res) => {
  const { id, name, category, price } = req.body;
  const newProduct = {
    id: id !== undefined ? Number(id) : products.length ? products[products.length - 1].id + 1 : 1,
    name,
    category,
    price,
  };
  products.push(newProduct);
  res.status(201).json({ message: 'Product added', product: newProduct });
});

// PUT replace/update an existing product
app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }
  const { name, category, price } = req.body;
  products[index] = { id, name, category, price };
  res.status(200).json({ message: 'Product replaced', product: products[index] });
});

// PATCH partially update an existing product
app.patch('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  if (req.body.name !== undefined) product.name = req.body.name;
  if (req.body.category !== undefined) product.category = req.body.category;
  if (req.body.price !== undefined) product.price = req.body.price;
  res.status(200).json({ message: 'Product updated', product });
});

// DELETE a product
app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }
  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ message: 'Product deleted', product: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
