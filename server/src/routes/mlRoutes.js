import express from 'express';
import Sale from '../models/Sale.js';
import axios from 'axios';
import Purchase from '../models/Purchase.js';
import MissingStock from '../models/MissingStock.js';
const router = express.Router();

// GET /api/ml/weekly-summary/:shopId
router.get('/weekly-summary/:shopId', async (req, res) => {
  try {
    const { shopId } = req.params;

    const latestSale = await Sale.findOne({ shop: shopId }).sort({ date: -1 });

    if (!latestSale) {
      return res.status(404).json({ message: "No sales data found for this shop." });
    }

    const endDate = new Date(latestSale.date);
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - 6);

    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];

    const pipeline = [
      {
        $match: {
          shop: shopId,
          date: { $gte: startStr, $lte: endStr }
        }
      },
      {
        $facet: {
          "totals": [
            {
              $group: {
                _id: null,
                totalSales: { $sum: "$total" },
                totalQty: { $sum: "$qty" },
                totalBills: { $sum: 1 }
              }
            }
          ],
          "products": [
            {
              $group: {
                _id: "$name",
                qtySold: { $sum: "$qty" },
                revenue: { $sum: "$total" }
              }
            },
            { $sort: { qtySold: -1 } }
          ],
          "daily": [
            {
              $group: {
                _id: "$date",
                dailySales: { $sum: "$total" },
                dailyQty: { $sum: "$qty" }
              }
            },
            { $sort: { _id: 1 } }
          ]
        }
      }
    ];

    const result = await Sale.aggregate(pipeline);
    const data = result[0];

    const response = {
      shopId,
      weekStart: startStr,
      weekEnd: endStr,
      totalSales: data.totals[0]?.totalSales || 0,
      totalBills: data.totals[0]?.totalBills || 0,
      totalQtySold: data.totals[0]?.totalQty || 0,
      topProducts: data.products.slice(0, 3),
      slowProducts: data.products.slice(-3).reverse(),
      dailyBreakdown: data.daily.map(d => ({ date: d._id, sales: d.dailySales, qty: d.dailyQty }))
    };

    res.json(response);

  } catch (error) {
    console.error("ML Summary Error:", error);
    res.status(500).json({ message: "Server error calculating ML insights" });
  }
});
router.get('/missing-insights/:shopId', async (req, res) => {
  try {
    const { shopId } = req.params;

    // Fetch the sales and purchases from MongoDB
    const sales = await Sale.find({ shop: shopId }).sort({ date: -1 }).limit(100);

    // Safely query Purchase directly
    let purchases = [];
    try {
      purchases = await Purchase.find({ shop: shopId }).sort({ date: -1 }).limit(100);
    } catch (pErr) {
      console.log("No purchases found or Purchase model issue:", pErr.message);
    }

    // Send data to Python AI service
    const aiResponse = await axios.post('http://localhost:8000/api/missing-products', {
      shopId: shopId,
      sales: sales,
      purchases: purchases,
      missing_stock: []
    });

    res.json(aiResponse.data);
  } catch (error) {
    console.error("AI Missing Insights Error:", error.message);
    res.status(500).json({ error: 'Failed to generate missing stock insights' });
  }
});
export default router;
// TEMPORARY SEED ROUTE
router.get('/force-seed-data', async (req, res) => {
  try {
    const newShops = ['AVIVA_CHICKENS', 'AHANA_CHICKENS', 'ARUN_POULTRY-FARM'];
    const products = ['BROILER CURRY CUT', 'BROILER SKINLESS', 'CHICKEN BONELESS', 'EGGS 30 PIECES'];
    let totalInserted = 0;

    for (const shop of newShops) {
      const dummySales = [];
      for (let i = 0; i < 14; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);

        // --- THE FIX: Format to exactly YYYY-MM-DD ---
        const cleanDateString = d.toISOString().split('T')[0];

        for (const product of products) {
          const qty = Math.floor(Math.random() * 20) + 5;
          const rate = Math.floor(Math.random() * 100) + 150;
          dummySales.push({
            shop: shop,
            date: cleanDateString, // Using the clean string now
            name: product,
            qty: qty,
            rate: rate,
            total: qty * rate
          });
        }
      }
      // Assuming Sale is imported at the top of mlRoutes.js
      await Sale.insertMany(dummySales);
      totalInserted += dummySales.length;
    }
    res.json({ message: `🎉 SUCCESS! Inserted ${totalInserted} formatted records.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/ml/predict-restock/:shopId
router.get('/predict-restock/:shopId', async (req, res) => {
  try {
    const { shopId } = req.params;
    // 1. Grab the days from the URL, or default to 7
    const days = req.query.days ? parseInt(req.query.days) : 7;

    // Fetch the last 100 sales for this specific shop
    const sales = await Sale.find({ shop: shopId }).sort({ date: -1 }).limit(100);

    if (!sales.length) {
      return res.json({ predictions: [] });
    }

    // 2. Send both the sales data AND the days variable to Python
    const aiResponse = await axios.post('http://localhost:8000/api/restock-prediction', {
      sales: sales,
      days: days
    });

    res.json(aiResponse.data);
  } catch (error) {
    console.error("AI Route Error:", error.message);
    res.status(500).json({ error: 'Failed to generate predictions' });
  }
});

// TEMPORARY ROUTE TO TRIGGER MISSING STOCK ALERTS
router.get('/force-seed-purchases', async (req, res) => {
  try {
    const newShops = ['AVIVA_CHICKENS', 'AHANA_CHICKENS', 'ARUN_POULTRY-FARM'];
    const products = ['BROILER CURRY CUT', 'BROILER SKINLESS', 'CHICKEN BONELESS', 'EGGS 30 PIECES'];
    let totalInserted = 0;

    for (const shop of newShops) {
      const dummyPurchases = [];
      // Generate 5 days of massive purchases
      for (let i = 0; i < 5; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const cleanDateString = d.toISOString().split('T')[0];

        for (const product of products) {
          // Buying between 100 and 150 units (way more than the 5-25 units being sold)
          const qty = Math.floor(Math.random() * 50) + 100;

          dummyPurchases.push({
            shop: shop,
            date: cleanDateString,
            name: product,
            qty: qty,
            unit: product === 'EGGS 30 PIECES' ? 'trays' : 'kg'
          });
        }
      }


      await Purchase.insertMany(dummyPurchases);
      totalInserted += dummyPurchases.length;
    }
    res.json({ message: `🚨 SUCCESS! Injected ${totalInserted} heavy purchases to trigger the alert system.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});