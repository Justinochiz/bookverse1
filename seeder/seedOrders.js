require('dotenv').config();
const db = require('../models');

async function seedOrders() {
  try {
    await db.sequelize.authenticate();
    console.log('DB connection OK');

    // TODO: Add order seeding logic when order model and schema are available.
    console.log('Order seeder is currently a placeholder.');

    process.exit(0);
  } catch (error) {
    console.error('Failed to seed orders:', error);
    process.exit(1);
  }
}

seedOrders();
