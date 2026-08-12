require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');

const app = express();

// ── Security & Logging ────────────────────────────────────
app.use(helmet());
app.use(morgan('dev'));

// ── CORS ──────────────────────────────────────────────────
app.use(cors({
  origin: true,
  credentials: true,
}));

// ── Body Parser ───────────────────────────────────────────
app.use(express.json());

// ── Global Rate Limiter ───────────────────────────────────
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { success: false, message: 'Too many requests, please try again later.' },
}));

// ── Routes ────────────────────────────────────────────────
app.use('/api/categories',  require('./routes/categories'));
app.use('/api/products',    require('./routes/products'));
app.use('/api/vendors',     require('./routes/vendors'));
app.use('/api/cart',        require('./routes/cart'));
app.use('/api/rfq',         require('./routes/rfq'));
app.use('/api/auth',        require('./routes/auth'));
app.use('/api/buyer',       require('./routes/buyer'));
app.use('/api/search',      require('./routes/search'));

// ── Health check ──────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'IndustryHub API is running', env: process.env.NODE_ENV });
});

// ── 404 Handler ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Global Error Handler ──────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

// ── Start ─────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅  IndustryHub API running on port ${PORT}`);
});
