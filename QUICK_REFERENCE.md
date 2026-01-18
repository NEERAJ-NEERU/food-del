# 🚀 Quick Reference - Frontend & Backend

## Starting the App

### Windows
```bash
cd c:\Users\mr\OneDrive\Attachments\Desktop\food-del
start.bat
```

### Linux/Mac
```bash
cd ~/food-del
bash start.sh
```

### Manual (Both Terminals)
```bash
# Terminal 1
cd backend
npm start

# Terminal 2
cd frontend
npm run dev
```

---

## 🌐 URLs

| What | URL |
|------|-----|
| Frontend App | http://localhost:5173 |
| Backend API | http://localhost:4000 |
| Health Check | http://localhost:4000/api/health |

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Main backend server |
| `backend/config/database.js` | Database setup & queries |
| `backend/routes/*` | API endpoints |
| `frontend/src/context/StoreContext.jsx` | Global state management |
| `frontend/src/api/apiClient.js` | API client & methods |
| `frontend/src/hooks/useApi.js` | Custom React hooks |

---

## 🔧 Common Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm start           # Run production
npm run dev         # Run with nodemon (auto-reload)
npm audit fix       # Fix vulnerabilities
```

### Frontend
```bash
cd frontend
npm install         # Install dependencies
npm run dev         # Run development server
npm run build       # Build for production
npm run lint        # Check code quality
```

---

## 🔑 API Endpoints Reference

### Authentication
```
POST   /api/user/register         # Create account
POST   /api/user/login            # Login
GET    /api/user/:userId          # Get profile
PUT    /api/user/:userId          # Update profile
```

### Food
```
GET    /api/food                  # All foods
GET    /api/food/:id              # Single food
POST   /api/food/add              # Add food (admin)
PUT    /api/food/:id              # Update food
DELETE /api/food/:id              # Delete food
```

### Cart
```
GET    /api/cart/:userId          # Get cart
POST   /api/cart/add              # Add item
PUT    /api/cart/:itemId          # Update quantity
DELETE /api/cart/:itemId          # Remove item
DELETE /api/cart/user/:userId     # Clear cart
```

### Orders
```
POST   /api/order/place-order     # Place order
GET    /api/order/user/:userId    # User orders
GET    /api/order/:orderId        # Order details
PUT    /api/order/:orderId/status # Update status
GET    /api/order                 # All orders (admin)
```

---

## 💡 Using in React Components

### Using Global State
```jsx
import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';

function MyComponent() {
  const { food_list, cartItems, userId, addToCart } = useContext(StoreContext);
  
  return (
    <div>
      {food_list.map(food => (
        <button onClick={() => addToCart(food.id)}>
          {food.name}
        </button>
      ))}
    </div>
  );
}
```

### Using API Directly
```jsx
import { userApi, foodApi } from '../api/apiClient';

async function loginUser() {
  try {
    const response = await userApi.login({
      email: 'user@example.com',
      password: 'password'
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}
```

### Using Custom Hooks
```jsx
import { useOrders } from '../hooks/useApi';

function OrdersPage() {
  const { orders, loading, getUserOrders } = useOrders();
  
  useEffect(() => {
    getUserOrders(userId);
  }, [userId]);
  
  return (/* JSX */);
}
```

---

## 🗄️ Database Tables

**Users** - User accounts
- id, name, email, password, phone, address, created_at

**Food Items** - Available foods
- id, name, description, price, image, category, created_at

**Cart Items** - User shopping carts
- id, user_id, food_id, quantity, added_at

**Orders** - Order history
- id, user_id, total_amount, status, delivery_address, payment_method, created_at

**Order Items** - Items in orders
- id, order_id, food_id, quantity, price

---

## 🔐 Authentication

### Flow
1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token auto-injected in all API requests
5. Backend validates token

### In Code
```jsx
// Login
const { token, userId } = await userApi.login(credentials);
localStorage.setItem('token', token);
localStorage.setItem('userId', userId);

// Use context methods
const { userId, token, loginUser, logoutUser } = useContext(StoreContext);
await loginUser(email, password);
```

---

## 🐛 Quick Fixes

### Backend won't start
```bash
# Kill process on port 4000
taskkill /PID <PID> /F

# Delete database to reset
del backend\fooddelivery.db

# Restart
cd backend && npm start
```

### Frontend won't connect to API
- Check backend is running: `http://localhost:4000/api/health`
- Check `.env` has correct URL
- Check browser console for errors

### Module not found
```bash
npm install --legacy-peer-deps
```

---

## 📝 Example: Add Food Feature

1. **Get all foods** (auto-loaded from context):
```jsx
const { food_list } = useContext(StoreContext);
```

2. **Display foods**:
```jsx
{food_list.map(food => (
  <div key={food.id}>
    <h3>{food.name}</h3>
    <p>${food.price}</p>
  </div>
))}
```

3. **Add to cart**:
```jsx
const { addToCart } = useContext(StoreContext);
<button onClick={() => addToCart(foodId)}>Add to Cart</button>
```

---

## 🎯 Popular API Calls

### Register
```javascript
const response = await userApi.register({
  name: 'John',
  email: 'john@example.com',
  password: 'pass123'
});
```

### Login
```javascript
const response = await userApi.login({
  email: 'john@example.com',
  password: 'pass123'
});
```

### Get Foods
```javascript
const response = await foodApi.getAll();
const foods = response.data.data;
```

### Place Order
```javascript
const response = await orderApi.placeOrder({
  userId: 1,
  totalAmount: 500,
  deliveryAddress: '123 Main St',
  paymentMethod: 'card',
  items: [{ foodId: 1, quantity: 2, price: 250 }]
});
```

---

## 📊 Useful Tools

### Test API Endpoints
```bash
# Using curl
curl -X GET http://localhost:4000/api/food

# Using Postman
# Import the API endpoints shown above
```

### Check Database
```bash
# SQLite command line
sqlite3 backend/fooddelivery.db
> SELECT * FROM users;
> SELECT * FROM food_items;
```

### Monitor Requests
- Open browser DevTools (F12)
- Go to Network tab
- Perform actions to see requests/responses

---

## 🎓 Learning Resources

- [Express.js Guide](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [SQLite Guide](https://www.sqlite.org/docs.html)
- [Axios Guide](https://axios-http.com/)
- [JWT Guide](https://jwt.io/)

---

## ✅ Checklist Before Deployment

- [ ] Backend runs without errors
- [ ] Frontend connects to backend API
- [ ] Authentication flow works
- [ ] Can add items to cart
- [ ] Can place orders
- [ ] All API endpoints respond correctly
- [ ] Database persists data correctly
- [ ] No console errors in browser
- [ ] No unhandled errors in terminal

---

**Need Help?** Check:
- `README.md` - Full documentation
- `SETUP.md` - Installation guide
- `INTEGRATION_GUIDE.md` - Integration details
- `backend/README.md` - Backend docs
- `frontend/README.md` - Frontend docs

---

**Happy Coding! 🚀**
