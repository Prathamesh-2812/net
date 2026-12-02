// Assignment 20: Securing Backend APIs using JWT, CORS, and Rate Limiting
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'secure_api_secret';

app.use(express.json());

// 1. CORS Configuration
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5500'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 2. Rate Limiting (max 5 requests per 1 minute per IP)
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again after 1 minute.' },
});

app.use('/api', apiLimiter);

// 3. JWT Authentication Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. Bearer token required.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Demo user login to generate JWT
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@college.edu' && password === 'admin123') {
    const token = jwt.sign({ email, role: 'Admin' }, JWT_SECRET, { expiresIn: '1h' });
    return res.status(200).json({ message: 'Login successful', token });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

// Protected endpoint
app.get('/api/secure-data', authenticateToken, (req, res) => {
  res.status(200).json({
    message: 'Secure API accessed successfully',
    user: req.user,
  });
});

app.listen(PORT, () => {
  console.log(`Secure API Server running on port ${PORT}`);
});
