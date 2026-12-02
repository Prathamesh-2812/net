// Assignment 7: Book Management System (Express + HTML)
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 450 },
  { id: 2, title: 'You Don\'t Know JS', author: 'Kyle Simpson', price: 380 },
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'book.html'));
});

// GET all books -> 200
app.get('/api/book', (req, res) => {
  res.status(200).json({ message: 'Books fetched successfully', data: books });
});

// GET book by ID -> 200 / 404
app.get('/api/book/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.status(200).json({ message: 'Book fetched successfully', data: book });
});

// POST add book -> 201
app.post('/api/book', (req, res) => {
  const { id, title, author, price } = req.body;
  const newBook = {
    id: id !== undefined ? Number(id) : books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
    price: Number(price),
  };
  books.push(newBook);
  res.status(201).json({ message: 'Book added successfully', data: newBook });
});

// PUT replace book -> 200 / 404
app.put('/api/book/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  const { title, author, price } = req.body;
  books[index] = { id, title, author, price: Number(price) };
  res.status(200).json({ message: 'Book replaced successfully', data: books[index] });
});

// PATCH update book -> 200 / 404
app.patch('/api/book/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  if (req.body.title !== undefined) book.title = req.body.title;
  if (req.body.author !== undefined) book.author = req.body.author;
  if (req.body.price !== undefined) book.price = Number(req.body.price);
  res.status(200).json({ message: 'Book updated successfully', data: book });
});

// DELETE book -> 200 / 404
app.delete('/api/book/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  const deleted = books.splice(index, 1)[0];
  res.status(200).json({ message: 'Book deleted successfully', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Book Server running on port ${PORT}`);
});
