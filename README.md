# 🍕 Food Delivery Application

A complete full-stack food delivery application built with React, Node.js, Express, and SQLite.

## 📋 Overview

This project includes:
- **Frontend**: React + Vite with modern UI components
- **Backend**: Node.js with Express.js REST API
- **Database**: SQLite for persistent data storage
- **Authentication**: JWT-based user authentication
- **Features**: Food browsing, shopping cart, order management

## 🗂️ Project Structure

```
food-del/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── api/             # API client & configuration
│   │   ├── components/      # Reusable React components
│   │   ├── context/         # Global state management
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── config/          # App configuration & constants
│   │   ├── assets/          # Images, fonts, etc.
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── .env                 # Environment variables
│   └── vite.config.js       # Vite configuration
│
├── backend/                  # Node.js/Express backend
│   ├── config/
│   │   └── database.js      # SQLite configuration
│   ├── routes/
│   │   ├── foodRoutes.js    # Food items API
│   │   ├── userRoutes.js    # User authentication API
│   │   ├── cartRoutes.js    # Shopping cart API
│   │   └── orderRoutes.js   # Orders API
│   ├── seeds/
│   │   └── seedData.js      # Database seeding script
│   ├── server.js            # Express server setup
│   ├── package.json
│   ├── .env                 # Environment variables
│   └── fooddelivery.db      # SQLite database (auto-created)
│
├── start.sh                 # Linux/Mac startup script
├── start.bat                # Windows startup script
├── SETUP.md                 # Detailed setup guide
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Git** (optional)

### Installation

1. **Clone or navigate to the project**
```bash
cd food-del
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install
```

### Running the Application

#### Option 1: Using Startup Scripts (Recommended)

**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
bash start.sh
```

#### Option 2: Manual - Run servers separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:4000/api
- **Health Check**: http://localhost:4000/api/health

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Authentication Endpoints

#### Register User
```
POST /user/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "phone": "1234567890",
  "address": "123 Main St"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "userId": 1
}
```

#### Login
```
POST /user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "userId": 1,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St"
  }
}
```

### Food Items Endpoints

#### Get All Foods
```
GET /food
```

#### Get Food by ID
```
GET /food/:id
```

#### Add Food Item (Admin)
```
POST /food/add
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Biryani",
  "description": "Fragrant rice dish",
  "price": 250,
  "image": "url_to_image",
  "category": "rice"
}
```

### Cart Endpoints

#### Get Cart
```
GET /cart/:userId
Authorization: Bearer <token>
```

#### Add to Cart
```
POST /cart/add
Content-Type: application/json
Authorization: Bearer <token>

{
  "userId": 1,
  "foodId": 5,
  "quantity": 2
}
```

#### Update Cart Item
```
PUT /cart/:cartItemId
Content-Type: application/json
Authorization: Bearer <token>

{
  "quantity": 3
}
```

#### Remove from Cart
```
DELETE /cart/:cartItemId
Authorization: Bearer <token>
```

#### Clear Cart
```
DELETE /cart/user/:userId
Authorization: Bearer <token>
```

### Order Endpoints

#### Place Order
```
POST /order/place-order
Content-Type: application/json
Authorization: Bearer <token>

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
GET /order/user/:userId
Authorization: Bearer <token>
```

#### Get Order Details
```
GET /order/:orderId
Authorization: Bearer <token>
```

#### Update Order Status (Admin)
```
PUT /order/:orderId/status
Content-Type: application/json
Authorization: Bearer <token>

{
  "status": "confirmed"
}
```

## 🎯 Features

### Current Features
- ✅ User Registration & Authentication
- ✅ Browse Food Items
- ✅ Shopping Cart Management
- ✅ Place Orders
- ✅ Order History & Tracking
- ✅ User Profile Management
- ✅ JWT Authentication
- ✅ SQLite Database
- ✅ CORS Enabled
- ✅ Error Handling

### Planned Features
- 🔄 Payment Gateway Integration
- 🔄 Email Notifications
- 🔄 Admin Dashboard
- 🔄 Delivery Tracking
- 🔄 Reviews & Ratings
- 🔄 Promotions & Coupons
- 🔄 Multi-language Support
- 🔄 Mobile App

## 🛠️ Technology Stack

### Frontend
- **React 19** - UI Library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP Client
- **Context API** - State Management

### Backend
- **Node.js** - Runtime
- **Express.js** - Web Framework
- **SQLite3** - Database
- **bcryptjs** - Password Hashing
- **JWT** - Authentication
- **CORS** - Cross-Origin Support

### Tools
- **npm** - Package Manager
- **nodemon** - Auto-reload (dev)
- **ESLint** - Code Linting

## 📝 Environment Variables

### Backend (.env)
```
PORT=4000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:4000/api
```

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS protection
- Environment variables for sensitive data
- Input validation on backend
- Error handling without exposing sensitive info

## 📊 Database Schema

### Users Table
- **id**: Primary Key (Auto-increment)
- **name**: User's full name
- **email**: Unique email address
- **password**: Hashed password
- **phone**: Contact number
- **address**: Delivery address
- **created_at**: Timestamp

### Food Items Table
- **id**: Primary Key (Auto-increment)
- **name**: Food name
- **description**: Food description
- **price**: Cost in rupees
- **image**: Image URL
- **category**: Food category
- **created_at**: Timestamp

### Cart Items Table
- **id**: Primary Key (Auto-increment)
- **user_id**: Foreign Key (users)
- **food_id**: Foreign Key (food_items)
- **quantity**: Item count
- **added_at**: Timestamp

### Orders Table
- **id**: Primary Key (Auto-increment)
- **user_id**: Foreign Key (users)
- **total_amount**: Order total
- **status**: Order status
- **delivery_address**: Delivery location
- **payment_method**: Payment type
- **created_at**: Timestamp

### Order Items Table
- **id**: Primary Key (Auto-increment)
- **order_id**: Foreign Key (orders)
- **food_id**: Foreign Key (food_items)
- **quantity**: Item count
- **price**: Item price at order time

## 🐛 Troubleshooting

### Backend Issues

**Port 4000 Already in Use**
```bash
# Find process on port 4000
netstat -ano | findstr :4000

# Kill the process
taskkill /PID <PID> /F
```

**Database Connection Error**
- Delete `backend/fooddelivery.db` file
- Restart backend server

**Module Not Found**
```bash
cd backend
npm install --legacy-peer-deps
```

### Frontend Issues

**Module Not Found**
```bash
cd frontend
npm install --legacy-peer-deps
```

**API Connection Failed**
- Ensure backend is running on port 4000
- Check CORS headers in response
- Check `.env` file has correct API URL

**Port 5173 Already in Use**
- Change port in `vite.config.js`
- Or kill existing process

## 📱 Development Tips

1. **Hot Module Reload**: Vite automatically reloads on file changes
2. **Nodemon**: Backend auto-reloads with nodemon in dev mode
3. **Dev Tools**: React DevTools browser extension recommended
4. **Network Tab**: Use browser DevTools to inspect API calls
5. **Console Logs**: Check browser console for frontend errors

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the 'dist' folder
```

### Backend Deployment (Heroku/Railway)
```bash
cd backend
npm install --production
# Set environment variables on hosting platform
```

## 📞 Support

For detailed setup instructions, see [SETUP.md](SETUP.md)

For backend documentation, see [backend/README.md](backend/README.md)

For frontend documentation, see [frontend/README.md](frontend/README.md)

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Made with ❤️ for food lovers**

Happy coding! 🚀
