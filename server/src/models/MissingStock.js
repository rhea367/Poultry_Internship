import mongoose from 'mongoose';

const missingStockSchema = new mongoose.Schema({
  shop: { type: String, required: true },
  date: { type: String, required: true },
  name: { type: String, required: true },
  missing: { type: Number, required: true },
  loss: { type: Number, required: true },
  unit: { type: String, required: true }
});

export default mongoose.models.MissingStock || mongoose.model('MissingStock', missingStockSchema);