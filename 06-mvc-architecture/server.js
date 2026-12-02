// Assignment 18: Employee Management System using MVC Architecture
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/collegeDB';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'views')));

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB: collegeDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use('/api/employees', employeeRoutes);

app.listen(PORT, () => {
  console.log(`MVC Server running on port ${PORT}`);
});
