const { runQuery } = require('./config/database');

const seedData = async () => {
  try {
    console.log('Seeding database with sample data...');

    // Sample food items
    const foodItems = [
      { name: 'Biryani', description: 'Fragrant rice with meat', price: 250, category: 'rice' },
      { name: 'Butter Chicken', description: 'Creamy butter chicken curry', price: 300, category: 'chicken' },
      { name: 'Masala Dosa', description: 'Crispy dosa with spiced potato filling', price: 120, category: 'south-indian' },
      { name: 'Tandoori Chicken', description: 'Spiced grilled chicken', price: 280, category: 'chicken' },
      { name: 'Paneer Tikka', description: 'Grilled cottage cheese cubes', price: 200, category: 'vegetarian' },
      { name: 'Chole Bhature', description: 'Fried bread with chickpeas curry', price: 150, category: 'north-indian' },
      { name: 'Samosa', description: 'Crispy fried pastry with potato filling', price: 50, category: 'snacks' },
      { name: 'Gulab Jamun', description: 'Sweet fried milk solids in syrup', price: 80, category: 'desserts' }
    ];

    for (const item of foodItems) {
      await runQuery(
        'INSERT INTO food_items (name, description, price, category) VALUES (?, ?, ?, ?)',
        [item.name, item.description, item.price, item.category]
      );
    }

    console.log('Sample data added successfully!');
  } catch (err) {
    console.error('Error seeding data:', err);
  }
};

module.exports = seedData;
