# 🚀 CryptoTrack — Real-Time Crypto & Stock Price Tracker

A professional full-stack web application for tracking cryptocurrency and stock prices in real-time, with portfolio management, price alerts, news, and admin dashboard.

![CryptoTrack](https://img.shields.io/badge/CryptoTrack-v1.0.0-00d4ff?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb)

---

## ✨ Features

### 🎯 Core Features
- **Real-Time Prices** — WebSocket-powered live crypto & stock prices (updated every 30s)
- **25,000+ Cryptocurrencies** — Full CoinGecko API integration
- **Stock Markets** — Major US stock coverage (AAPL, TSLA, NVDA, etc.)
- **Interactive Charts** — Area, line charts with 1D / 7D / 1M / 3M / 1Y timeframes
- **Price Ticker** — Scrolling live price bar at top of all pages

### 👤 Auth & Security
- **Email/Password** registration with full validation
- **OAuth**: Google, Apple, Twitter/X, Facebook sign-in
- **Email Verification** — Branded verification emails
- **Forgot Password** — Secure reset flow via email
- **2FA Ready** — Architecture supports 2FA
- **Account Lockout** — After 5 failed attempts
- **JWT Tokens** — Access + refresh token rotation
- **Rate Limiting** — Per-route request throttling
- **bcrypt** password hashing with 12 salt rounds

### 📊 User Dashboard
- **Portfolio Tracker** — Multi-portfolio support with buy/sell transactions
- **P&L Analytics** — Real-time profit/loss per holding and overall
- **Allocation Chart** — Pie chart showing portfolio distribution
- **Watchlists** — Multiple watchlists, add crypto & stocks
- **Price Alerts** — Email notifications when prices hit your targets
- **Market News** — Curated crypto & financial news feed

### ⚙️ Settings
- Profile management (name, username, bio, country, timezone)
- Password change
- Email notifications preferences
- Chart type and data refresh preferences
- Theme (dark / light / system)
- **Account deletion** with confirmation

### 🛡️ Admin Panel
- User management (ban, role change, plan upgrade, delete)
- User growth analytics chart
- Support ticket management (open, in-progress, resolved, close)
- Platform statistics dashboard

### 🌐 Public Pages
- **Landing Page** — Storytelling hero with 3D floating coins + globe
- **About Page**
- **Contact Form** — With email notifications to support
- **Privacy Policy**
- **Terms of Service**

### 🎨 UI/UX
- **Dark theme** by default with stunning glassmorphism
- **3D Globe** — Three.js interactive globe with city nodes
- **Floating Coins** — Three.js animated coin scene in hero
- **Scroll Animations** — Framer Motion throughout
- **Responsive** — Mobile-first, works on all screen sizes
- **Live Ticker** — Auto-scrolling price bar
- **Skeleton Loading** — Smooth loading states everywhere

---

## 🗂️ Project Structure

```
cryptotrack/
├── backend/                   # Express.js API
│   ├── config/
│   │   └── passport.js        # OAuth strategies
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   ├── User.js            # Full user model
│   │   ├── Watchlist.js
│   │   ├── Alert.js
│   │   ├── Portfolio.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── auth.js            # Register, login, OAuth, verify, reset
│   │   ├── user.js            # Profile, settings, delete account
│   │   ├── crypto.js          # CoinGecko proxy routes
│   │   ├── stock.js           # Stock market routes
│   │   ├── watchlist.js       # CRUD watchlists
│   │   ├── alerts.js          # Price alerts CRUD
│   │   ├── portfolio.js       # Portfolio & transactions
│   │   ├── news.js            # News feed
│   │   ├── contact.js         # Support form
│   │   └── admin.js           # Admin routes (protected)
│   ├── services/
│   │   └── priceService.js    # Price fetching + WebSocket broadcast
│   ├── utils/
│   │   ├── email.js           # Branded email templates + SMTP
│   │   └── jwt.js             # Token generation utilities
│   ├── server.js              # Main Express + WebSocket server
│   └── .env.example           # Environment variable template
│
└── frontend/                  # React + Vite + Tailwind
    └── src/
        ├── components/
        │   ├── layout/
        │   │   └── MainLayout.jsx    # Sidebar + navbar
        │   ├── charts/
        │   │   ├── PriceChart.jsx    # Recharts area/line chart
        │   │   └── Sparkline.jsx     # Mini price sparklines
        │   ├── landing/
        │   │   ├── Globe3D.jsx       # Three.js interactive globe
        │   │   └── FloatingCoins.jsx # Three.js coin animations
        │   └── shared/
        │       └── PriceTicker.jsx   # Live scrolling price bar
        ├── pages/
        │   ├── LandingPage.jsx       # Marketing homepage
        │   ├── AuthPage.jsx          # Login / Register / Forgot
        │   ├── DashboardPage.jsx     # Main dashboard
        │   ├── CryptoPage.jsx        # Crypto markets table
        │   ├── CryptoDetailPage.jsx  # Individual coin detail
        │   ├── StocksPage.jsx        # Stock markets table
        │   ├── PortfolioPage.jsx     # Portfolio tracker
        │   ├── WatchlistPage.jsx     # Watchlist manager
        │   ├── AlertsPage.jsx        # Price alerts
        │   ├── NewsPage.jsx          # Market news feed
        │   ├── SettingsPage.jsx      # Account settings
        │   ├── AdminPage.jsx         # Admin dashboard
        │   ├── AboutPage.jsx
        │   ├── ContactPage.jsx
        │   ├── PrivacyPage.jsx
        │   └── TermsPage.jsx
        ├── services/
        │   └── api.js               # Axios API client
        ├── store/
        │   └── authStore.js         # Zustand auth state
        ├── hooks/
        │   └── useWebSocket.js      # WebSocket hook
        └── utils/
            └── format.js            # Price/number formatters
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or Atlas)
- **npm** v8+

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd cryptotrack

# Install all dependencies
npm run install:all
```

### 2. Configure Environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your credentials:

```env
# Required
MONGODB_URI=mongodb://localhost:27017/cryptotrack
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars
SESSION_SECRET=your-session-secret

# Email (Required for alerts & verification)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your-app-password   # Use Gmail App Password
EMAIL_FROM=noreply@cryptotrack.com

# OAuth (Optional but recommended)
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx

# Crypto Data (Optional - free tier works without key)
COINGECKO_API_KEY=xxx

CLIENT_URL=http://localhost:5173
```

### 3. Run in Development

```bash
npm run dev
```

This starts:
- **Backend** at `http://localhost:5000`
- **Frontend** at `http://localhost:5173`
- **WebSocket** at `ws://localhost:5000/ws`

### 4. Build for Production

```bash
npm run build          # Build frontend
npm start              # Start backend (serves API)
```

---

## 🔑 OAuth Setup

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add callback: `http://localhost:5000/api/auth/google/callback`
4. Copy Client ID & Secret to `.env`

### Other Providers
Follow similar steps for Apple, Twitter/X, and Facebook OAuth applications.

---

## 📧 Email Configuration

For Gmail, create an [App Password](https://myaccount.google.com/apppasswords):
1. Enable 2FA on your Google account
2. Go to Security → App Passwords
3. Generate a password for "Mail"
4. Use it as `SMTP_PASS` in `.env`

---

## 💾 Database

MongoDB collections created automatically:
- `users` — User accounts & preferences
- `watchlists` — User watchlists
- `portfolios` — Investment portfolios with transactions
- `alerts` — Price alerts
- `contacts` — Support messages

---

## 🔐 Default Admin

To make a user admin, update MongoDB directly:
```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

Or set `ADMIN_EMAIL` in `.env` to auto-promote on first registration.

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Current user |
| GET | `/api/auth/verify-email/:token` | Verify email |
| POST | `/api/auth/forgot-password` | Request reset |
| POST | `/api/auth/reset-password/:token` | Reset password |
| POST | `/api/auth/refresh` | Refresh JWT |
| GET | `/api/auth/google` | Google OAuth |

### Crypto
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/crypto/markets` | Top coins |
| GET | `/api/crypto/global` | Global stats |
| GET | `/api/crypto/trending` | Trending coins |
| GET | `/api/crypto/:id` | Coin detail |
| GET | `/api/crypto/:id/history` | Price history |

### User (🔒 Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get profile |
| PUT | `/api/users/me` | Update profile |
| PUT | `/api/users/me/password` | Change password |
| PUT | `/api/users/me/preferences` | Update preferences |
| DELETE | `/api/users/me` | Delete account |

---

## 🎨 Customization

### Colors (CSS Variables in `index.css`)
```css
--accent-cyan: #00d4ff;     /* Primary brand color */
--accent-purple: #7b2ff7;   /* Secondary color */
--accent-green: #00ff88;    /* Positive/up */
--accent-red: #ff4757;      /* Negative/down */
```

### Adding Real Stock Data
Replace mock data in `backend/routes/stock.js` with a real API:
- **Finnhub** (free tier): `FINNHUB_API_KEY` in `.env`
- **Alpha Vantage** (free tier): `ALPHA_VANTAGE_API_KEY` in `.env`
- **Polygon.io** (free tier): recommended for production

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 + Vite |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| 3D Graphics | Three.js |
| Charts | Recharts |
| State Management | Zustand |
| Data Fetching | TanStack Query |
| Backend | Express.js + Node.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT + Passport.js |
| Real-Time | WebSocket (ws) |
| Email | Nodemailer |
| Security | Helmet, bcryptjs, rate-limit |

---

## 📄 License

MIT License — Free to use for personal and commercial projects.

---

## 💬 Support

- Open a [GitHub Issue](https://github.com/your-repo/issues)
- Email: support@cryptotrack.com
- Use the in-app contact form

---

**Built with ❤️ for the trading community**
