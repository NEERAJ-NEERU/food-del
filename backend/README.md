# Food Delivery Backend

Node.js and Express.js backend for the food delivery application with SQLite database.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with:
```
PORT=4000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Project Structure

```
backend/
├── config/
│   └── database.js          # SQLite database configuration
├── routes/
│   ├── foodRoutes.js        # Food items endpoints
│   ├── userRoutes.js        # User authentication endpoints
│   ├── cartRoutes.js        # Shopping cart endpoints
│   └── orderRoutes.js       # Order management endpoints
├── server.js                # Main server file
├── package.json
├── .env                     # Environment variables
└── fooddelivery.db          # SQLite database (auto-created)
```

## API Endpoints

### Food Items
- `GET /api/food` - Get all food items
- `GET /api/food/:id` - Get food item by ID
- `POST /api/food/add` - Add new food item (Admin)
- `PUT /api/food/:id` - Update food item
- `DELETE /api/food/:id` - Delete food item

### User Authentication
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user
- `GET /api/user/:userId` - Get user profile
- `PUT /api/user/:userId` - Update user profile

### Shopping Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:cartItemId` - Update cart item quantity
- `DELETE /api/cart/:cartItemId` - Remove item from cart
- `DELETE /api/cart/user/:userId` - Clear entire cart

### Orders
- `POST /api/order/place-order` - Place new order
- `GET /api/order/user/:userId` - Get user's orders
- `GET /api/order/:orderId` - Get order details
- `PUT /api/order/:orderId/status` - Update order status
- `GET /api/order` - Get all orders (Admin)

## Database Schema

### Users Table
- id: Primary key
- name: User's name
- email: Unique email
- password: Hashed password
- phone: Phone number
- address: Delivery address
- created_at: Timestamp

### Food Items Table
- id: Primary key
- name: Food name
- description: Food description
- price: Price
- image: Image URL
- category: Food category
- created_at: Timestamp

### Cart Items Table
- id: Primary key
- user_id: Foreign key (users)
- food_id: Foreign key (food_items)
- quantity: Item quantity
- added_at: Timestamp

### Orders Table
- id: Primary key
- user_id: Foreign key (users)
- total_amount: Order total
- status: Order status (pending, confirmed, delivered)
- delivery_address: Delivery address
- payment_method: Payment method
- created_at: Timestamp

### Order Items Table
- id: Primary key
- order_id: Foreign key (orders)
- food_id: Foreign key (food_items)
- quantity: Item quantity
- price: Item price

## Technologies

- **Express.js** - Web framework
- **SQLite3** - Database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **multer** - File uploads
- **dotenv** - Environment variables
