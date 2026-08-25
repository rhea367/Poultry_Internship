import mongoose from 'mongoose';
import dotenv from 'dotenv';
// Adjust this path if your Sale model is located somewhere else!
import Sale from './src/models/Sale.js';

dotenv.config();

const newShops = ['AVIVA_CHICKENS', 'AHANA_CHICKENS', 'ARUN_POULTRY-FARM'];
const products = ['BROILER CURRY CUT', 'BROILER SKINLESS', 'CHICKEN BONELESS', 'EGGS 30 PIECES'];

async function generateSales() {
  try {
    const mongoURI = 'mongodb://poultry_admin:Poultry1234@ac-kgiyhyb-shard-00-00.dh6wa40.mongodb.net:27017,ac-kgiyhyb-shard-00-01.dh6wa40.mongodb.net:27017,ac-kgiyhyb-shard-00-02.dh6wa40.mongodb.net:27017/poultry_app?tls=true&replicaSet=atlas-6iv0qf-shard-0&authSource=admin&retryWrites=true&w=majority&appName=poultry-cluster'
    await mongoose.connect(mongoURI);
    console.log('🔌 Connected to MongoDB');

    let totalInserted = 0;

    for (const shop of newShops) {
      const dummySales = [];

      for (let i = 0; i < 14; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        for (const product of products) {
          // 1. Generate the numbers first
          const qty = Math.floor(Math.random() * 20) + 5;
          const rate = Math.floor(Math.random() * 100) + 150;
          const total = qty * rate; // 2. Calculate the required total

          dummySales.push({
            shop: shop,
            date: date,
            name: product,
            qty: qty,
            rate: rate,
            total: total // 3. Include it in the database save
          });
        }
      }

      await Sale.insertMany(dummySales);
      totalInserted += dummySales.length;
      console.log(`✅ Generated ${dummySales.length} sales records for ${shop}`);
    }

    console.log(`\n🎉 Success! Inserted a total of ${totalInserted} dummy records.`);
    process.exit(0);

  } catch (error) {
    console.error('❌ Error generating data:', error);
    process.exit(1);
  }
}

generateSales();