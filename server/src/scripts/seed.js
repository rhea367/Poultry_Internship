import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { seedShops } from '../data/seedData.js';
import { Shop } from '../models/Shop.js';
import { Item } from '../models/Item.js';
import { Sale } from '../models/Sale.js';
import { Purchase } from '../models/Purchase.js';
import { MissingStock } from '../models/MissingStock.js';

dotenv.config();

async function seedDatabase() {
  await connectDB();

  await Promise.all([
    Shop.deleteMany({}),
    Item.deleteMany({}),
    Sale.deleteMany({}),
    Purchase.deleteMany({}),
    MissingStock.deleteMany({})
  ]);

  for (const shopData of seedShops) {
    const shop = await Shop.create({
      name: shopData.name,
      area: shopData.area,
      manager: shopData.manager,
      status: shopData.status
    });

    await Item.insertMany(shopData.items.map((item) => ({ ...item, shop: shop._id })));
    await Sale.insertMany(shopData.sales.map((sale) => ({ ...sale, shop: shop._id })));
    await Purchase.insertMany(shopData.purchases.map((purchase) => ({ ...purchase, shop: shop._id })));
    await MissingStock.insertMany(shopData.missingStock.map((stock) => ({ ...stock, shop: shop._id })));
  }

  console.log('Database seeded successfully');
  await mongoose.disconnect();
}

seedDatabase().catch(async (error) => {
  console.error('Seed failed:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
