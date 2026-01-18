const express = require('express');
const router = express.Router();
const { allQuery, getQuery, runQuery } = require('../config/database');

// Get all food items
router.get('/', async (req, res) => {
  try {
    const foods = await allQuery('SELECT * FROM food_items');
    res.json({ success: true, data: foods });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get food item by ID
router.get('/:id', async (req, res) => {
  try {
    const food = await getQuery('SELECT * FROM food_items WHERE id = ?', [req.params.id]);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, data: food });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Add food item (admin only)
router.post('/add', async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;
    
    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'Name and price are required' });
    }

    const result = await runQuery(
      'INSERT INTO food_items (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)',
      [name, description, price, image, category]
    );

    res.json({ success: true, message: 'Food item added', id: result.lastID });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update food item
router.put('/:id', async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;
    
    await runQuery(
      'UPDATE food_items SET name = ?, description = ?, price = ?, image = ?, category = ? WHERE id = ?',
      [name, description, price, image, category, req.params.id]
    );

    res.json({ success: true, message: 'Food item updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delete food item
router.delete('/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM food_items WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Food item deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
