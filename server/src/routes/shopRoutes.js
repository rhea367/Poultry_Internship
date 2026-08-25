import express from 'express';
import Shop from '../models/Shop.js';
import Item from '../models/Item.js';
import Sale from '../models/Sale.js';
import Purchase from '../models/Purchase.js';
import MissingStock from '../models/MissingStock.js';

const router = express.Router();

const roundQty = (value) => Math.round(Number(value || 0) * 1000) / 1000;

const getReorderLevel = (unit) => {
  if (unit === 'TRAYS') {
    return 8;
  }

  if (unit === 'NOS') {
    return 20;
  }

  return 15;
};

const findShopItem = (shopId, { itemId, name }) => {
  const trimmedName = String(name || '').trim();
  const query = itemId ? { _id: itemId, shop: shopId } : { name: trimmedName, shop: shopId };
  return Item.findOne(query);
};

const buildStockBalance = async (shopId) => {
  const [items, sales, purchases, missingStock] = await Promise.all([
    Item.find({ shop: shopId }).sort({ name: 1 }),
    Sale.find({ shop: shopId }),
    Purchase.find({ shop: shopId }),
    MissingStock.find({ shop: shopId })
  ]);

  const rowsByName = new Map();

  const ensureRow = (name, defaults = {}) => {
    if (!rowsByName.has(name)) {
      const unit = defaults.unit || 'KGS';
      rowsByName.set(name, {
        name,
        unit,
        rate: Number(defaults.rate || 0),
        purchased: 0,
        sold: 0,
        missing: 0
      });
    }

    const row = rowsByName.get(name);

    if (defaults.unit && row.unit === 'KGS') {
      row.unit = defaults.unit;
    }

    if (defaults.rate && !row.rate) {
      row.rate = Number(defaults.rate);
    }

    return row;
  };

  items.forEach((item) => ensureRow(item.name, { unit: item.unit, rate: item.rate }));
  purchases.forEach((purchase) => {
    ensureRow(purchase.name, { unit: purchase.unit }).purchased += Number(purchase.qty || 0);
  });
  sales.forEach((sale) => {
    ensureRow(sale.name, { rate: sale.rate }).sold += Number(sale.qty || 0);
  });
  missingStock.forEach((stock) => {
    ensureRow(stock.name, { unit: stock.unit }).missing += Number(stock.missing || 0);
  });

  return [...rowsByName.values()]
    .map((row) => {
      const available = roundQty(row.purchased - row.sold - row.missing);
      const reorderLevel = getReorderLevel(row.unit);
      const suggestedPurchase = available < reorderLevel ? roundQty(reorderLevel - available + reorderLevel * 0.5) : 0;
      const status = available <= 0 ? 'Critical' : available < reorderLevel ? 'Low' : 'Good';

      return {
        ...row,
        purchased: roundQty(row.purchased),
        sold: roundQty(row.sold),
        missing: roundQty(row.missing),
        available,
        reorderLevel,
        suggestedPurchase,
        stockValue: Math.round(available * Number(row.rate || 0)),
        status
      };
    })
    .sort((a, b) => {
      const priority = { Critical: 0, Low: 1, Good: 2 };
      return priority[a.status] - priority[b.status] || a.name.localeCompare(b.name);
    });
};

router.get('/', async (req, res) => {
  const shops = await Shop.find().sort({ name: 1 });
  res.json(shops);
});

router.get('/:shopId', async (req, res) => {
  const shop = await Shop.findById(req.params.shopId);

  if (!shop) {
    return res.status(404).json({ message: 'Shop not found' });
  }

  res.json(shop);
});

router.get('/:shopId/items', async (req, res) => {
  const items = await Item.find({ shop: req.params.shopId }).sort({ name: 1 });
  res.json(items);
});

router.patch('/:shopId/items/:itemId', async (req, res) => {
  const { rate } = req.body;

  if (!Number.isFinite(Number(rate)) || Number(rate) <= 0) {
    return res.status(400).json({ message: 'Rate must be a positive number' });
  }

  const item = await Item.findOneAndUpdate(
    { _id: req.params.itemId, shop: req.params.shopId },
    { rate: Number(rate) },
    { new: true }
  );

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  res.json(item);
});

router.get('/:shopId/sales', async (req, res) => {
  const query = { shop: req.params.shopId };

  if (req.query.date) {
    query.date = req.query.date;
  }

  const sales = await Sale.find(query).sort({ date: -1, time: -1 });
  res.json(sales);
});

router.post('/:shopId/sales', async (req, res) => {
  const { itemId, name, qty, date, time } = req.body;
  const saleQty = Number(qty);

  if (!date || typeof date !== 'string') {
    return res.status(400).json({ message: 'Sale date is required' });
  }

  if (!Number.isFinite(saleQty) || saleQty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  const shop = await Shop.findById(req.params.shopId);

  if (!shop) {
    return res.status(404).json({ message: 'Shop not found' });
  }

  const item = await findShopItem(req.params.shopId, { itemId, name });

  if (!item) {
    return res.status(404).json({ message: 'Item not found for this shop' });
  }

  const total = Math.round(saleQty * item.rate);
  const sale = await Sale.create({
    shop: req.params.shopId,
    date,
    time: String(time || '').trim(),
    name: item.name,
    qty: saleQty,
    rate: item.rate,
    total
  });

  res.status(201).json(sale);
});

router.patch('/:shopId/sales/:saleId', async (req, res) => {
  const { itemId, name, qty, date, time } = req.body;
  const sale = await Sale.findOne({ _id: req.params.saleId, shop: req.params.shopId });

  if (!sale) {
    return res.status(404).json({ message: 'Sale not found' });
  }

  const saleQty = qty === undefined ? sale.qty : Number(qty);

  if (!Number.isFinite(saleQty) || saleQty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  const item = itemId || name ? await findShopItem(req.params.shopId, { itemId, name }) : await findShopItem(req.params.shopId, { name: sale.name });

  if (!item) {
    return res.status(404).json({ message: 'Item not found for this shop' });
  }

  sale.name = item.name;
  sale.qty = saleQty;
  sale.rate = item.rate;
  sale.total = Math.round(saleQty * item.rate);

  if (date !== undefined) {
    sale.date = String(date).trim();
  }

  if (time !== undefined) {
    sale.time = String(time).trim();
  }

  await sale.save();
  res.json(sale);
});

router.delete('/:shopId/sales/:saleId', async (req, res) => {
  const sale = await Sale.findOneAndDelete({ _id: req.params.saleId, shop: req.params.shopId });

  if (!sale) {
    return res.status(404).json({ message: 'Sale not found' });
  }

  res.json({ message: 'Sale deleted' });
});

router.get('/:shopId/purchases', async (req, res) => {
  const purchases = await Purchase.find({ shop: req.params.shopId }).sort({ date: -1 });
  res.json(purchases);
});

router.post('/:shopId/purchases', async (req, res) => {
  const { itemId, name, qty, date, unit } = req.body;
  const purchaseQty = Number(qty);

  if (!date || typeof date !== 'string') {
    return res.status(400).json({ message: 'Purchase date is required' });
  }

  if (!Number.isFinite(purchaseQty) || purchaseQty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  const shop = await Shop.findById(req.params.shopId);

  if (!shop) {
    return res.status(404).json({ message: 'Shop not found' });
  }

  const item = await findShopItem(req.params.shopId, { itemId, name });

  if (!item) {
    return res.status(404).json({ message: 'Item not found for this shop' });
  }

  const purchase = await Purchase.create({
    shop: req.params.shopId,
    date,
    name: item.name,
    qty: purchaseQty,
    unit: String(unit || item.unit || 'KGS').trim().toUpperCase()
  });

  res.status(201).json(purchase);
});

router.patch('/:shopId/purchases/:purchaseId', async (req, res) => {
  const { itemId, name, qty, date, unit } = req.body;
  const purchase = await Purchase.findOne({ _id: req.params.purchaseId, shop: req.params.shopId });

  if (!purchase) {
    return res.status(404).json({ message: 'Purchase not found' });
  }

  const purchaseQty = qty === undefined ? purchase.qty : Number(qty);

  if (!Number.isFinite(purchaseQty) || purchaseQty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  const item = itemId || name
    ? await findShopItem(req.params.shopId, { itemId, name })
    : await findShopItem(req.params.shopId, { name: purchase.name });

  if (!item) {
    return res.status(404).json({ message: 'Item not found for this shop' });
  }

  purchase.name = item.name;
  purchase.qty = purchaseQty;

  if (date !== undefined) {
    purchase.date = String(date).trim();
  }

  if (unit !== undefined) {
    purchase.unit = String(unit || item.unit || 'KGS').trim().toUpperCase();
  }

  await purchase.save();
  res.json(purchase);
});

router.delete('/:shopId/purchases/:purchaseId', async (req, res) => {
  const purchase = await Purchase.findOneAndDelete({ _id: req.params.purchaseId, shop: req.params.shopId });

  if (!purchase) {
    return res.status(404).json({ message: 'Purchase not found' });
  }

  res.json({ message: 'Purchase deleted' });
});

router.get('/:shopId/stock-balance', async (req, res) => {
  const shop = await Shop.findById(req.params.shopId);

  if (!shop) {
    return res.status(404).json({ message: 'Shop not found' });
  }

  const stockBalance = await buildStockBalance(req.params.shopId);
  res.json(stockBalance);
});

router.get('/:shopId/low-stock', async (req, res) => {
  const shop = await Shop.findById(req.params.shopId);

  if (!shop) {
    return res.status(404).json({ message: 'Shop not found' });
  }

  const stockBalance = await buildStockBalance(req.params.shopId);
  res.json(stockBalance.filter((row) => row.status !== 'Good'));
});

router.get('/:shopId/missing-stock', async (req, res) => {
  const missingStock = await MissingStock.find({ shop: req.params.shopId }).sort({ date: -1 });
  res.json(missingStock);
});

router.get('/:shopId/summary', async (req, res) => {
  const sales = await Sale.find({ shop: req.params.shopId });
  const missingStock = await MissingStock.find({ shop: req.params.shopId });

  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalBills = sales.length;
  const totalLoss = missingStock.reduce((sum, stock) => sum + stock.loss, 0);
  const itemTotals = sales.reduce((totals, sale) => {
    totals[sale.name] = (totals[sale.name] || 0) + sale.total;
    return totals;
  }, {});
  const topItem = Object.entries(itemTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || 'No sales';

  res.json({
    totalSales,
    totalBills,
    topItem,
    totalLoss,
    todaySales: totalSales,
    bills: totalBills,
    stockLoss: totalLoss
  });
});

export default router;