require('dotenv').config();
const db = require('../models');

const products = [
  {
    description: 'The Midnight Library',
    cost_price: 300.00,
    sell_price: 399.00,
    img_path: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    quantity: 18
  },
  {
    description: 'Atomic Habits',
    cost_price: 280.00,
    sell_price: 349.00,
    img_path: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    quantity: 24
  },
  {
    description: 'The Alchemist',
    cost_price: 220.00,
    sell_price: 299.00,
    img_path: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    quantity: 32
  },
  {
    description: 'Dune',
    cost_price: 340.00,
    sell_price: 419.00,
    img_path: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80',
    quantity: 10
  }
];

async function seedItems() {
  try {
    await db.sequelize.authenticate();
    console.log('DB connection OK');

    for (const product of products) {
      const existingItem = await db.Item.findOne({ where: { description: product.description } });
      if (!existingItem) {
        const item = await db.Item.create({
          description: product.description,
          cost_price: product.cost_price,
          sell_price: product.sell_price,
          img_path: product.img_path
        });
        await db.Stock.create({ item_id: item.item_id, quantity: product.quantity });
        console.log(`Created item: ${product.description}`);
      } else {
        console.log(`Item already exists: ${product.description}`);
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('Failed to seed items:', error);
    process.exit(1);
  }
}

seedItems();
