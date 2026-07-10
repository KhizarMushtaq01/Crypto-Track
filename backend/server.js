const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const rateLimit = require('express-rate-limit');
const http = require('http');
const WebSocket = require('ws');
const passport = require('passport');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// WebSocket server for real-time price updates
const wss = new WebSocket.Server({ server, path: '/ws' });

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const cryptoRoutes = require('./routes/crypto');
const stockRoutes = require('./routes/stock');
const watchlistRoutes = require('./routes/watchlist');
const alertRoutes = require('./routes/alerts');
const portfolioRoutes = require('./routes/portfolio');
const adminRoutes = require('./routes/admin');
const newsRoutes = require('./routes/news');
const contactRoutes = require('./routes/contact');

// Passport config
require('./config/passport');

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Auth-specific stricter rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many auth attempts, please try again later.' },
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Session configuration - FIXED
// This works with both old and new versions of connect-mongo
let sessionStore;
try {
  // Try the new version (4.x+)
  if (MongoStore.create) {
    sessionStore = MongoStore.create({
      mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/cryptotrack',
      ttl: 14 * 24 * 60 * 60,
    });
  } else {
    throw new Error('Use old version');
  }
} catch (error) {
  // Fallback to old version (3.x)
  const OldMongoStore = require('connect-mongo')(session);
  sessionStore = new OldMongoStore({
    mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/cryptotrack',
    ttl: 14 * 24 * 60 * 60,
  });
}

app.use(session({
  secret: process.env.SESSION_SECRET || 'cryptotrack-session-secret',
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 14 * 24 * 60 * 60 * 1000,
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  },
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cryptotrack')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/crypto', cryptoRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  });
});

// WebSocket price streaming
try {
  const priceService = require('./services/priceService');
  if (priceService.initWebSocket) {
    priceService.initWebSocket(wss);
  }
} catch (error) {
  console.warn('⚠️ Price service not available:', error.message);
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate entry' });
  }
  
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 CryptoTrack Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 WebSocket server ready at ws://localhost:${PORT}/ws`);
});

module.exports = { app, server, wss };