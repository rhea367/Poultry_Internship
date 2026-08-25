import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Sale from './src/models/Sale.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/poultry_db';

async function seedDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear any broken data
    await Sale.deleteMany({ shop: 'UDUPI_CHICKENS' });

    const sales = [];
    const today = new Date();

    // Generate 7 days of synthetic sales
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];

      sales.push({ shop: 'UDUPI_CHICKENS', date: dateStr, name: 'BROILER SKINLESS', qty: 40 + i, rate: 290, total: Math.round((40+i)*290) });
      sales.push({ shop: 'UDUPI_CHICKENS', date: dateStr, name: 'BROILER CURRY CUT', qty: 35 + i, rate: 245, total: Math.round((35+i)*245) });
      sales.push({ shop: 'UDUPI_CHICKENS', date: dateStr, name: 'CHICKEN BONELESS', qty: 15 + i, rate: 365, total: Math.round((15+i)*365) });
      sales.push({ shop: 'UDUPI_CHICKENS', date: dateStr, name: 'EGGS 30 PIECES', qty: 8 + i, rate: 175, total: Math.round((8+i)*175) });
    }

    await Sale.insertMany(sales);
    console.log('✅ 28 Sale records successfully added to UDUPI CHICKENS!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedDB();