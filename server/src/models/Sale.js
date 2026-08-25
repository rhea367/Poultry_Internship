import mongoose from 'mongoose';

const saleSchema = new mongoose.Schema({
  shop: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  rate: { type: Number, required: true },
  total: { type: Number, required: true }
});

export default mongoose.models.Sale || mongoose.model('Sale', saleSchema);