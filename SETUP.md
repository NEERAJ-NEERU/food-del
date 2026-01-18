# Food Delivery Application - Setup Guide

This is a full-stack food delivery application with a React frontend and Node.js/Express backend using SQLite.

## Project Structure

```
food-del/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── api/       # API client configuration
│   │   ├── components/# React components
│   │   ├── context/   # Context API for state management
│   │   ├── hooks/     # Custom React hooks
│   │   └── pages/     # Page components
│   └── package.json
├── backend/           # Node.js/Express backend
│   ├── config/        # Database configuration
│   ├── routes/        # API routes
│   ├── seeds/         # Database seeding
│   ├── server.js      # Main server file
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- SQLite3

## Installation & Setup

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create `.env` file with:
```
PORT=4000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

The frontend is configured to connect to `http://localhost:4000/api`

## Running the Application

### Start Backend Server

```bash
cd backend
npm start          # Production mode
# or
npm run dev        # Development mode with auto-reload (requires nodemon)
```

The backend will run on: `http://localhost:4000`

### Start Frontend Development Server

In a new terminal:
```bash
cd frontend
npm run dev
```

The frontend will run on: `http://localhost:5173`

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/user/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "address": "123 Main St"
}
```

#### Login
```
POST /api/user/login
{
  "email": "john@example.com",
  "password": "password123"
}
Response:
{
  "success": true,
  "token": "jwt_token",
  "userId": 1,
  "user": { /* user data */ }
}
```

### Food Items Endpoints

#### Get All Foods
```
GET /api/food
```

#### Get Food by ID
```
GET /api/food/:id
```

#### Add Food (Admin)
```
POST /api/food/add
{
  "name": "Biryani",
  "description": "Fragrant rice dish",
  "price": 250,
  "category": "rice"
}
```

### Cart Endpoints

#### Get User Cart
```
GET /api/cart/:userId
```

#### Add to Cart
```
POST /api/cart/add
{
  "userId": 1,
  "foodId": 5,
  "quantity": 2
}
```

#### Update Cart Item
```
PUT /api/cart/:cartItemId
{
  "quantity": 3
}
```

#### Remove from Cart
```
DELETE /api/cart/:cartItemId
```

### Order Endpoints

#### Place Order
```
POST /api/order/place-order
{
  "userId": 1,
  "totalAmount": 500,
  "deliveryAddress": "123 Main St",
  "paymentMethod": "card",
  "items": [
    {
      "foodId": 1,
      "quantity": 2,
      "price": 250
    }
  ]
}
```

#### Get User Orders
```
GET /api/order/user/:userId
```

#### Get Order Details
```
GET /api/order/:orderId
```

## Frontend Components Structure

### Context API
- **StoreContext**: Manages global state including:
  - Food list from backend
  - Shopping cart
  - User authentication
  - Cart operations

### Custom Hooks
- **useOrders**: Handle order operations
- **useUser**: Handle user profile operations

### API Client
- Centralized axios instance with automatic token injection
- Organized API methods for food, user, cart, and orders

## Features Implemented

### Backend
✅ User authentication with JWT
✅ Food item management (CRUD)
✅ Shopping cart management
✅ Order placement and tracking
✅ SQLite database with relationships
✅ Error handling and validation

### Frontend
✅ Integration with backend API
✅ State management with Context API
✅ Custom hooks for API operations
✅ Automatic token injection in requests
✅ User authentication flow
✅ Cart management
✅ Order management

## Troubleshooting

### Backend won't start
- Check if port 4000 is available
- Ensure all dependencies are installed: `npm install`
- Check .env file is properly configured

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:4000`
- Check CORS is enabled (it is by default)
- Check browser console for error messages

### Database issues
- SQLite database is automatically created on first run
- Check if backend/fooddelivery.db exists
- Delete fooddelivery.db to reset database if needed

## Development Tips

1. **Hot Reload**: Both frontend (Vite) and backend (with nodemon) support hot reload
2. **Database**: SQLite database persists in `backend/fooddelivery.db`
3. **Authentication**: JWT tokens are stored in localStorage on frontend
4. **API Calls**: All API calls automatically include JWT token if available

## Next Steps

1. Update React components to display food from backend
2. Implement login/register pages with context methods
3. Add order history and tracking pages
4. Implement admin panel for food management
5. Add payment integration
6. Deploy to production

## Support

For issues or questions, check:
- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`
- API Documentation in this file
