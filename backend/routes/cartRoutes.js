const express = require('express');
const router = express.Router();
const { getQuery, runQuery, allQuery } = require('../config/database');

// Get user's cart
router.get('/:userId', async (req, res) => {
  try {
    const cartItems = await allQuery(
      `SELECT c.id, c.quantity, f.id as food_id, f.name, f.price, f.image 
       FROM cart_items c 
       JOIN food_items f ON c.food_id = f.id 
       WHERE c.user_id = ?
       ORDER BY c.added_at DESC`,
      [req.params.userId]
    );
    res.json({ success: true, data: cartItems });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Add to cart
router.post('/add', async (req, res) => {
  try {
    const { userId, foodId, quantity } = req.body;

    if (!userId || !foodId || !quantity) {
      return res.status(400).json({ success: false, message: 'UserId, foodId and quantity are required' });
    }

    // Check if item already in cart
    const existingItem = await getQuery(
      'SELECT * FROM cart_items WHERE user_id = ? AND food_id = ?',
      [userId, foodId]
    );

    if (existingItem) {
      // Update quantity
      await runQuery(
        'UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND food_id = ?',
        [quantity, userId, foodId]
      );
    } else {
      // Add new item
      await runQuery(
        'INSERT INTO cart_items (user_id, food_id, quantity) VALUES (?, ?, ?)',
        [userId, foodId, quantity]
      );
    }

    res.json({ success: true, message: 'Item added to cart' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Remove from cart
router.delete('/:cartItemId', async (req, res) => {
  try {
    await runQuery('DELETE FROM cart_items WHERE id = ?', [req.params.cartItemId]);
    res.json({ success: true, message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update cart item quantity
router.put('/:cartItemId', async (req, res) => {
  try {
    const { quantity } = req.body;

    if (quantity <= 0) {
      await runQuery('DELETE FROM cart_items WHERE id = ?', [req.params.cartItemId]);
    } else {
      await runQuery(
        'UPDATE cart_items SET quantity = ? WHERE id = ?',
        [quantity, req.params.cartItemId]
      );
    }

    res.json({ success: true, message: 'Cart updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Clear cart
router.delete('/user/:userId', async (req, res) => {
  try {
    await runQuery('DELETE FROM cart_items WHERE user_id = ?', [req.params.userId]);
    res.json({ success: true, message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
