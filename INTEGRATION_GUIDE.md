# Frontend & Backend Integration Guide

## ✅ Setup Complete!

Your Food Delivery application is now fully set up with:

### Backend (Node.js + Express + SQLite)
- ✅ Express server running on port 4000
- ✅ SQLite database with 5 interconnected tables
- ✅ JWT authentication system
- ✅ CRUD APIs for foods, users, cart, and orders
- ✅ Password hashing with bcryptjs
- ✅ CORS enabled for frontend communication

**Location**: `backend/`
**Database**: `backend/fooddelivery.db` (auto-created)

### Frontend (React + Vite)
- ✅ React 19 with Vite build tool
- ✅ Axios HTTP client configured
- ✅ Context API for global state management
- ✅ API integration with backend
- ✅ JWT token auto-injection in requests
- ✅ Custom hooks for orders and user operations

**Location**: `frontend/`
**Development Server**: Vite on port 5173

### API Client Configuration
- ✅ Centralized axios instance: `frontend/src/api/apiClient.js`
- ✅ Environment variables: `frontend/.env`
- ✅ App configuration: `frontend/src/config/constants.js`
- ✅ Custom hooks: `frontend/src/hooks/useApi.js`

---

## 🚀 How to Run

### Method 1: Quick Start (Windows)
```bash
cd c:\Users\mr\OneDrive\Attachments\Desktop\food-del
start.bat
```

This will open two new command windows:
- One for backend (port 4000)
- One for frontend (port 5173)

### Method 2: Quick Start (Linux/Mac)
```bash
cd ~/food-del
bash start.sh
```

### Method 3: Manual Setup

**Terminal 1 - Start Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Access Points

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:4000 |
| API Documentation | http://localhost:4000/api |
| Health Check | http://localhost:4000/api/health |

---

## 📂 Key Files Created

### Backend Files
```
backend/
├── server.js                    # Main Express server
├── package.json                 # Backend dependencies
├── .env                        # Backend config (PORT, JWT_SECRET)
├── .gitignore                  # Git ignore patterns
├── config/
│   └── database.js            # SQLite setup & queries
├── routes/
│   ├── foodRoutes.js          # Food CRUD operations
│   ├── userRoutes.js          # Auth & user profile
│   ├── cartRoutes.js          # Shopping cart operations
│   └── orderRoutes.js         # Order management
├── seeds/
│   └── seedData.js            # Sample data
└── README.md                   # Backend documentation
```

### Frontend Files
```
frontend/
├── package.json               # Frontend dependencies (+ axios)
├── .env                       # Frontend config (API URL)
├── vite.config.js             # Vite configuration
├── src/
│   ├── api/
│   │   └── apiClient.js      # Axios instance & API methods
│   ├── config/
│   │   └── constants.js      # App constants & configuration
│   ├── hooks/
│   │   └── useApi.js         # Custom hooks (orders, user)
│   ├── context/
│   │   └── StoreContext.jsx  # Global state + backend integration
│   ├── App.jsx               # Main app component
│   └── main.jsx              # React entry point
└── README.md                  # Frontend documentation
```

### Root Files
```
food-del/
├── README.md                   # Main project documentation
├── SETUP.md                    # Detailed setup guide
├── start.sh                    # Linux/Mac startup script
└── start.bat                   # Windows startup script
```

---

## 🔑 Key Integration Points

### 1. Global State Management
**File**: `frontend/src/context/StoreContext.jsx`

Features:
- Fetches food list from backend on app load
- Manages user authentication state
- Handles shopping cart with backend sync
- Auto-loads user's cart when logged in
- Login/Register/Logout functions

Usage in components:
```jsx
import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';

function MyComponent() {
  const { food_list, cartItems, userId, loginUser } = useContext(StoreContext);
  
  return (/* JSX */);
}
```

### 2. API Communication
**File**: `frontend/src/api/apiClient.js`

Features:
- Automatic JWT token injection
- Error handling
- Organized API methods
- Interceptors for requests

Usage in components:
```jsx
import { userApi, foodApi, orderApi } from '../api/apiClient';

// Login
const response = await userApi.login({ email, password });

// Get foods
const foods = await foodApi.getAll();

// Place order
const order = await orderApi.placeOrder(orderData);
```

### 3. Custom Hooks
**File**: `frontend/src/hooks/useApi.js`

Available hooks:
- `useOrders()` - Order operations (place, fetch, etc.)
- `useUser()` - User profile operations

Example:
```jsx
import { useOrders } from '../hooks/useApi';

function OrderComponent() {
  const { orders, loading, placeOrder, getUserOrders } = useOrders();
  
  return (/* JSX */);
}
```

---

## 🔌 Authentication Flow

1. **User Registration/Login**
   - Frontend sends credentials to backend
   - Backend returns JWT token
   - Token stored in localStorage
   - Token auto-injected in all subsequent requests

2. **Protected Routes**
   - Check `userId` from context
   - Redirect to login if not authenticated

3. **Token Refresh**
   - Currently: Token stored until 7 days
   - Consider implementing refresh tokens for production

---

## 💾 Database Operations

### SQLite Database Interactions

**Automatic Tables Created:**
1. `users` - User accounts
2. `food_items` - Available foods
3. `cart_items` - User shopping carts
4. `orders` - Order history
5. `order_items` - Order line items

**Database File**: `backend/fooddelivery.db`

To reset database:
```bash
# Stop backend server
# Delete: backend/fooddelivery.db
# Start backend server (tables will be recreated)
```

---

## 🧪 Testing the Integration

### Test User Registration
```bash
curl -X POST http://localhost:4000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "1234567890",
    "address": "123 Main St"
  }'
```

### Test Get Foods
```bash
curl http://localhost:4000/api/food
```

### Test Health Check
```bash
curl http://localhost:4000/api/health
```

---

## ⚙️ Environment Variables

### Backend (.env)
```env
PORT=4000                                    # Server port
NODE_ENV=development                        # Environment
JWT_SECRET=your_jwt_secret_key_here        # JWT signing key
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:4000/api     # Backend API URL
```

---

## 📊 Data Flow

```
User Interaction (React Component)
         ↓
   useContext(StoreContext)
         ↓
   API Call via apiClient.js
         ↓
   Axios HTTP Request
         ↓
   Express Backend Route
         ↓
   Database Query (SQLite)
         ↓
   Response → Frontend
         ↓
   Update Context/State
         ↓
   Component Re-renders
```

---

## 🔄 Development Workflow

1. **Backend Changes**
   - Edit files in `backend/routes/` or `backend/config/`
   - Server auto-reloads with nodemon
   - Test with curl or Postman

2. **Frontend Changes**
   - Edit files in `frontend/src/`
   - Browser auto-reloads with Vite
   - Changes reflected immediately

3. **Database Changes**
   - Edit schema in `backend/config/database.js`
   - Restart backend
   - Database auto-migrates

---

## 🐛 Common Issues & Solutions

### "Cannot GET /api/food"
**Cause**: Backend not running
**Solution**: 
```bash
cd backend
npm start
```

### "Cannot connect to localhost:4000"
**Cause**: Port 4000 in use or backend crashed
**Solution**: 
```bash
# Check port
netstat -ano | findstr :4000
# Kill process if needed
taskkill /PID <PID> /F
```

### "ENOENT: no such file or directory, open '.env'"
**Cause**: .env file missing
**Solution**: `.env` files are auto-created. Restart server.

### "Module not found: axios"
**Cause**: npm install didn't complete
**Solution**:
```bash
cd frontend
npm install axios
```

---

## 📈 Next Steps

1. **Update Components** - Modify React components to use backend data
2. **Add More Features** - Payment integration, notifications, etc.
3. **Deploy** - Push to production (Vercel, Heroku, etc.)
4. **Admin Panel** - Create admin dashboard for food management
5. **Mobile App** - React Native version of the app

---

## ✨ Features Ready to Use

- ✅ User Registration & Login
- ✅ Browse Food Items
- ✅ Add/Remove from Cart
- ✅ Place Orders
- ✅ View Order History
- ✅ Update User Profile
- ✅ JWT Authentication
- ✅ CORS Support

---

## 📞 Support Resources

- **Main README**: `README.md` - Full project overview
- **Setup Guide**: `SETUP.md` - Detailed installation steps
- **Backend Docs**: `backend/README.md` - API documentation
- **Frontend Docs**: `frontend/README.md` - Component guide

---

## 🎉 You're All Set!

Your food delivery application is ready with:
- ✅ Fully functional backend API
- ✅ React frontend with state management
- ✅ SQLite database
- ✅ JWT authentication
- ✅ Complete integration

Run `start.bat` (Windows) or `bash start.sh` (Linux/Mac) to begin!

Happy coding! 🚀
