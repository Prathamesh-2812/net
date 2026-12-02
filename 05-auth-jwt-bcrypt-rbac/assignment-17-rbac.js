// Assignment 17: Role-Based Access Control (Admin, Faculty, Student)
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/collegeDB';
const JWT_SECRET = process.env.JWT_SECRET || 'rbac_secret_key';

app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB: collegeDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Faculty', 'Student'], default: 'Student' },
  },
  { timestamps: true, collection: 'users_a17' }
);

const User = mongoose.model('UserA17', userSchema);

let records = [
  { id: 1, title: 'Data Structures Lab' },
  { id: 2, title: 'Backend Development Lab' },
];

// Authentication Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization Bearer token required' });
  }
  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Role-Checking Middleware
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Forbidden: Role '${req.user ? req.user.role : 'Unknown'}' does not have permission`,
      });
    }
    next();
  };
}

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role: role || 'Student' });
    res.status(201).json({
      message: 'User registered',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: '1h',
    });

    res.status(200).json({ message: 'Login successful', role: user.role, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// View -> Admin, Faculty, Student
app.get('/api/records', authenticateToken, authorizeRoles('Admin', 'Faculty', 'Student'), (req, res) => {
  res.status(200).json({ message: 'Records viewed', role: req.user.role, data: records });
});

// Add -> Admin, Faculty
app.post('/api/records', authenticateToken, authorizeRoles('Admin', 'Faculty'), (req, res) => {
  const newRecord = { id: records.length + 1, title: req.body.title || 'New Record' };
  records.push(newRecord);
  res.status(201).json({ message: 'Record added', data: newRecord });
});

// Update -> Admin, Faculty
app.put('/api/records/:id', authenticateToken, authorizeRoles('Admin', 'Faculty'), (req, res) => {
  const rec = records.find((r) => r.id === Number(req.params.id));
  if (!rec) return res.status(404).json({ message: 'Record not found' });
  rec.title = req.body.title || rec.title;
  res.status(200).json({ message: 'Record updated', data: rec });
});

// Delete -> Admin only
app.delete('/api/records/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const idx = records.findIndex((r) => r.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: 'Record not found' });
  const deleted = records.splice(idx, 1)[0];
  res.status(200).json({ message: 'Record deleted by Admin', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Assignment 17 RBAC Server running on port ${PORT}`);
});
