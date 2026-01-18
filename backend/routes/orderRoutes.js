const express = require('express');
const router = express.Router();
const { getQuery, runQuery, allQuery } = require('../config/database');

// Place order
router.post('/place-order', async (req, res) => {
  try {
    const { userId, totalAmount, deliveryAddress, paymentMethod, items } = req.body;

    if (!userId || !totalAmount || !deliveryAddress || !items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    // Create order
    const orderResult = await runQuery(
      'INSERT INTO orders (user_id, total_amount, delivery_address, payment_method, status) VALUES (?, ?, ?, ?, ?)',
      [userId, totalAmount, deliveryAddress, paymentMethod, 'pending']
    );

    const orderId = orderResult.lastID;

    // Add order items
    for (const item of items) {
      await runQuery(
        'INSERT INTO order_items (order_id, food_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.foodId, item.quantity, item.price]
      );
    }

    // Clear user's cart
    await runQuery('DELETE FROM cart_items WHERE user_id = ?', [userId]);

    res.json({
      success: true,
      message: 'Order placed successfully',
      orderId: orderId
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get user's orders
router.get('/user/:userId', async (req, res) => {
  try {
    const orders = await allQuery(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get order details
router.get('/:orderId', async (req, res) => {
  try {
    const order = await getQuery('SELECT * FROM orders WHERE id = ?', [req.params.orderId]);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const orderItems = await allQuery(
      `SELECT oi.*, f.name, f.image 
       FROM order_items oi 
       JOIN food_items f ON oi.food_id = f.id 
       WHERE oi.order_id = ?`,
      [req.params.orderId]
    );

    res.json({ success: true, data: { ...order, items: orderItems } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update order status
router.put('/:orderId/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    await runQuery(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, req.params.orderId]
    );

    res.json({ success: true, message: 'Order status updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all orders (admin)
router.get('/', async (req, res) => {
  try {
    const orders = await allQuery(
      'SELECT * FROM orders ORDER BY created_at DESC'
    );
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
