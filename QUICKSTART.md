# 🚀 TradePro Quick Start Guide

## One-Minute Setup

### Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

Backend runs on `http://localhost:5000`

**Test Credentials:**
- Admin: `admin@tradepro.dev` / `Admin@123`
- User: `user@tradepro.dev` / `User@1234`

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

---

## ✅ What's Included

### Backend (Express + MongoDB)
- ✅ User authentication & JWT tokens
- ✅ Stock CRUD operations (admin only)
- ✅ Buy/Sell trading engine with balance tracking
- ✅ Portfolio management & performance analytics
- ✅ Transaction history
- ✅ Admin dashboard & user management
- ✅ Stock price polling service
- ✅ Comprehensive test suite (4/4 passing)
- ✅ Rate limiting, CORS, security headers

### Frontend (React 18)
- ✅ Login/Register pages
- ✅ Dashboard with market overview
- ✅ Stock listing & search
- ✅ Portfolio tracking
- ✅ Transaction history
- ✅ Admin dashboard
- ✅ User management
- ✅ Responsive Bootstrap UI
- ✅ Context API for global state
- ✅ Protected/Admin routes

---

## 📊 Database

Uses MongoDB Atlas (connection included in `.env`)

**Collections:**
- Users (with roles: USER, ADMIN)
- Stocks (with historical data)
- Transactions (BUY/SELL records)
- Portfolios (user holdings)

---

## 🧪 Testing

```bash
cd backend
npm test
```

**Results:** ✅ 4/4 test suites passing
- Auth (register/login)
- Stocks (CRUD)
- Trading (buy/sell)
- Admin access control

---

## 📚 API Examples

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@tradepro.dev","password":"User@1234"}'
```

### Buy Stock
```bash
curl -X POST http://localhost:5000/api/trades/buy \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"stockId":"<stock_id>","quantity":10}'
```

### Get Portfolio
```bash
curl http://localhost:5000/api/portfolio \
  -H "Authorization: Bearer <token>"
```

---

## 🎯 Key Features

| Feature | Status | Details |
|---------|--------|---------|
| User Auth | ✅ | JWT + bcrypt hashing |
| Stock Management | ✅ | Admin CRUD operations |
| Trading | ✅ | Buy/sell with balance validation |
| Portfolio | ✅ | Track holdings & P&L |
| Admin Dashboard | ✅ | Stats & user management |
| Security | ✅ | Helmet, rate limiting, CORS |
| Testing | ✅ | Jest + Supertest (4/4 pass) |
| Frontend Build | ✅ | Production-ready bundle |

---

## 🚀 Deployment

### Backend (Heroku/Railway)
```bash
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build/ folder
```

---

## 📖 Full Documentation

See `README.md` in root directory for:
- Complete API endpoint reference
- Database schema details
- Environment variable guide
- Security features
- Performance optimizations

---

## 💡 Next Steps

1. **Customize seed data** → `backend/scripts/seed.js`
2. **Add real stock API** → `backend/services/stockPriceService.js`
3. **Deploy backends** → Heroku/Railway
4. **Deploy frontend** → Vercel/Netlify
5. **Add WebSockets** for real-time updates

---

**Built with ❤️ using MERN stack**
