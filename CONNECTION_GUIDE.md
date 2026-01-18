# 🔗 Frontend & Backend Connection Guide

## ✅ Connection Status: COMPLETE

All frontend components are now connected to the backend APIs!

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                       USER BROWSER                              │
└────────────────┬────────────────────────────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  StoreContext (Global State Management)                 │   │
│  │  ├─ food_list (from backend API)                        │   │
│  │  ├─ cartItems (local + synced to backend)               │   │
│  │  ├─ userId (from authentication)                        │   │
│  │  ├─ token (JWT from backend)                            │   │
│  │  └─ Loading states                                      │   │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                       │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │  API Client (apiClient.js)                             │   │
│  │  ├─ userApi (login, register, profile)                 │   │
│  │  ├─ foodApi (get foods)                                │   │
│  │  ├─ cartApi (add, update, remove, clear)               │   │
│  │  └─ orderApi (place, get, track)                       │   │
│  │                                                         │   │
│  │  Features:                                              │   │
│  │  ✓ Auto JWT token injection                            │   │
│  │  ✓ Error handling                                       │   │
│  │  ✓ Loading states                                       │   │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                       │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │  React Components                                       │   │
│  │  ├─ LoginPopup (register/login)                         │   │
│  │  ├─ Navbar (show user, logout)                          │   │
│  │  ├─ FoodDisplay (display foods from API)                │   │
│  │  ├─ FoodItem (add/remove cart)                          │   │
│  │  ├─ Cart (show items, checkout)                         │   │
│  │  └─ PlaceOrder (submit order to API)                    │   │
│  └─────────────────────────────────────────────────────────┘   │
└────────────┬─────────────────────────────────────────────────────┘
             │
             ↓  Axios HTTP Requests (http://localhost:4000/api)
             │
┌────────────┴──────────────────────────────────────────────────────┐
│              EXPRESS BACKEND (Node.js)                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Routes                                                  │   │
│  │  ├─ /api/user (register, login, profile)                │   │
│  │  ├─ /api/food (get, add, update, delete)                │   │
│  │  ├─ /api/cart (add, update, remove, clear)              │   │
│  │  └─ /api/order (place, get, track, update status)       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                         │                                        │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │  Database Operations                                    │   │
│  │  ├─ Password hashing (bcryptjs)                         │   │
│  │  ├─ JWT generation                                      │   │
│  │  ├─ Database queries                                    │   │
│  │  └─ Error handling                                      │   │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                        │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │  SQLite Database (fooddelivery.db)                      │   │
│  │  ├─ users (id, name, email, password, phone, address)  │   │
│  │  ├─ food_items (id, name, price, image, category)      │   │
│  │  ├─ cart_items (id, user_id, food_id, quantity)        │   │
│  │  ├─ orders (id, user_id, total, status, address)       │   │
│  │  └─ order_items (id, order_id, food_id, quantity)      │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────┘
```

---

## 📋 Updated Components

### 1. LoginPopup Component ✅
**File**: `frontend/src/components/LoginPopup/LoginPopup.jsx`

**Features**:
- Connects to `userApi.register()` and `userApi.login()`
- Saves JWT token and userId to localStorage
- Auto-closes on successful login/register
- Shows error messages
- Loading state during submission

**Code Example**:
```jsx
const { loginUser, registerUser } = useContext(StoreContext);

await loginUser(email, password);
await registerUser(name, email, password);
```

---

### 2. FoodDisplay Component ✅
**File**: `frontend/src/components/FoodDisplay/FoodDisplay.jsx`

**Features**:
- Fetches food from backend on app load
- Uses food IDs from backend (not _id)
- Shows loading state
- Filters by category
- Fixed: Changed `item._id` to `item.id`

**Connected to**:
- `StoreContext.food_list` (populated from API)
- `StoreContext.loading` (from API calls)

---

### 3. FoodItem Component ✅
**File**: `frontend/src/components/FoodItem/FoodItem.jsx`

**Features**:
- Add/remove items from cart
- Connected to `addToCart()` and `removeFromCart()`
- Syncs with backend cart via StoreContext

**How it works**:
```jsx
onClick={() => addToCart(id)}  // Sends to backend
onClick={() => removeFromCart(id)}  // Removes from backend
```

---

### 4. Cart Component ✅
**File**: `frontend/src/pages/Cart/Cart.jsx`

**Features**:
- Displays items from backend cart
- Removes items from backend
- Shows total with delivery fee
- Requires login before checkout
- Fixed: Changed `item._id` to `item.id`

**Key Methods**:
```jsx
removeFromCart(item.id)  // Calls backend API
getTotalCartAmount()     // Calculates total
```

---

### 5. PlaceOrder Component ✅
**File**: `frontend/src/pages/PlaceOrder/PlaceOrder.jsx`

**Features**:
- Collects delivery information
- Creates order items from cart
- Sends to `orderApi.placeOrder()`
- Clears cart after successful order
- Shows success message with Order ID
- Requires login + non-empty cart

**Order Creation Flow**:
1. User fills delivery form
2. Form submitted to `orderApi.placeOrder()`
3. Backend creates order and clears cart
4. Success message shown
5. Redirect to home page

---

### 6. Navbar Component ✅
**File**: `frontend/src/components/Navbar/Navbar.jsx`

**Features**:
- Shows login button when logged out
- Shows logout button when logged in
- User icon indicator
- Logout clears session and redirects
- Fixed typo: "Sing in" → "Sign in"

**Logout Function**:
```jsx
handleLogout() {
  logoutUser()  // Clears localStorage
  window.location.href = "/"
}
```

---

## 🔌 API Endpoints Connected

### User Authentication
```
POST /api/user/register
POST /api/user/login
GET /api/user/:userId
PUT /api/user/:userId
```

### Food Management
```
GET /api/food
GET /api/food/:id
POST /api/food/add
PUT /api/food/:id
DELETE /api/food/:id
```

### Shopping Cart
```
GET /api/cart/:userId
POST /api/cart/add
PUT /api/cart/:cartItemId
DELETE /api/cart/:cartItemId
DELETE /api/cart/user/:userId
```

### Orders
```
POST /api/order/place-order
GET /api/order/user/:userId
GET /api/order/:orderId
PUT /api/order/:orderId/status
GET /api/order
```

---

## 🔐 Authentication Flow

### Registration Flow
```
User enters name, email, password
         ↓
LoginPopup calls registerUser()
         ↓
registerUser() calls userApi.register()
         ↓
Backend validates and hashes password
         ↓
User account created in database
         ↓
JWT token returned to frontend
         ↓
Token + userId saved to localStorage
         ↓
StoreContext updated with user data
         ↓
LoginPopup closes, user logged in
```

### Login Flow
```
User enters email, password
         ↓
LoginPopup calls loginUser()
         ↓
loginUser() calls userApi.login()
         ↓
Backend validates credentials
         ↓
JWT token returned to frontend
         ↓
Token + userId saved to localStorage
         ↓
User cart loaded from backend
         ↓
StoreContext updated
         ↓
User logged in successfully
```

### Logout Flow
```
User clicks Logout button
         ↓
logoutUser() called
         ↓
localStorage cleared
         ↓
StoreContext reset
         ↓
Redirect to home page
         ↓
User logged out
```

---

## 🛒 Shopping Cart Flow

### Add Item to Cart
```
User clicks "Add" button on food item
         ↓
addToCart(foodId) called
         ↓
cartApi.addItem() sends to backend
         ↓
Backend adds item to cart_items table
         ↓
Frontend state updated
         ↓
UI shows item quantity
```

### Remove Item from Cart
```
User clicks "Remove" or "X" button
         ↓
removeFromCart(foodId) called
         ↓
cartApi.removeItem() or updateItem()
         ↓
Backend updates quantity or deletes item
         ↓
Frontend state updated
         ↓
Cart displays updated items
```

### Place Order
```
User fills delivery form and clicks "Proceed to Payment"
         ↓
Validation: User logged in? Cart not empty?
         ↓
Build order items array from cart
         ↓
orderApi.placeOrder() sends to backend
         ↓
Backend creates order record
         ↓
Backend creates order_items records
         ↓
Backend clears user's cart
         ↓
Frontend shows success message
         ↓
Order placed successfully
```

---

## 🎯 User Journey

### First Time User
```
1. Visit app
2. Click "Sign in"
3. Fill registration form
4. Account created, logged in
5. Browse food items (loaded from API)
6. Click "Add" on food item
7. Item added to cart (synced with backend)
8. Click "Go to Cart"
9. Review cart items (from backend)
10. Click "Proceed to Checkout"
11. Fill delivery address
12. Click "Proceed to Payment"
13. Order created in database
14. Success message shown
15. Can view order history
```

### Returning User
```
1. Visit app
2. Click "Sign in"
3. Enter email and password
4. Logged in, cart loaded from backend
5. Browse and shop
6. Checkout and place order
```

---

## ✨ Key Features Implemented

### Global State Management
✅ Food list fetched from backend on app load
✅ User authentication state persisted in localStorage
✅ Cart items synced with backend
✅ Auto-login on page refresh (if token exists)
✅ Loading states managed

### API Integration
✅ Centralized API client with Axios
✅ Automatic JWT token injection
✅ Error handling and user feedback
✅ Loading indicators
✅ Organized API methods

### Security
✅ Passwords hashed on backend
✅ JWT token-based authentication
✅ Token auto-injected in requests
✅ Protected routes (require login for order)
✅ Secure token storage

### User Experience
✅ Login/Register modal
✅ Show/hide logout button based on auth
✅ Loading states during API calls
✅ Error messages displayed
✅ Form validation
✅ Auto-close forms on success

---

## 🚀 Testing the Connection

### 1. Start Both Servers
```bash
# Terminal 1
cd backend
npm start

# Terminal 2
cd frontend
npm run dev
```

### 2. Test Registration
- Go to http://localhost:5173
- Click "Sign in"
- Fill registration form
- Click "Create account"
- Should show success and close form

### 3. Test Login
- Click "Sign in"
- Enter credentials
- Click "Login"
- Should close form and show logout button

### 4. Test Food Display
- Food items should load from backend
- If empty, add food to database first

### 5. Test Add to Cart
- Click "Add" on a food item
- Item quantity should appear
- Should sync with backend

### 6. Test Checkout
- Click "Go to Cart"
- See items with totals
- Click "Proceed to Checkout"
- Fill form and submit
- Should show order success

---

## 🔍 Debugging Tips

### Check Frontend Console (F12)
- Look for API call logs
- Check for error messages
- Verify token in localStorage

### Check Browser Network Tab (F12)
- See HTTP requests to backend
- Check response status codes
- View response data

### Check Backend Terminal
- See API request logs
- Check error messages
- Database query results

### Test with curl
```bash
# Get all foods
curl http://localhost:4000/api/food

# Health check
curl http://localhost:4000/api/health
```

---

## 📊 Architecture Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| UI Components | React | Display and interaction |
| State Management | Context API | Global state |
| API Client | Axios | HTTP communication |
| Backend Server | Express.js | Business logic |
| Database | SQLite | Data persistence |
| Authentication | JWT + bcryptjs | Security |

---

## ✅ Connection Verification Checklist

- [x] StoreContext updated with API calls
- [x] API client configured with Axios
- [x] LoginPopup connected to auth APIs
- [x] FoodDisplay fetches from backend
- [x] Cart component syncs with backend
- [x] PlaceOrder submits to backend
- [x] Navbar shows user status
- [x] JWT token auto-injected
- [x] Error handling implemented
- [x] Loading states added
- [x] All components use backend data

---

## 🎉 Frontend & Backend are Now Connected!

All components are working together seamlessly. The application is ready to:
- ✅ Register and authenticate users
- ✅ Display food items from database
- ✅ Manage shopping cart with backend sync
- ✅ Place and track orders
- ✅ Handle user sessions

Run the application and test the complete flow!
