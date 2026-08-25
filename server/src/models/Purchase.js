import mongoose from 'mongoose';

const purchaseSchema = new mongoose.Schema({
  shop: { type: String, required: true },
  date: { type: String, required: true },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  unit: { type: String, required: true }
});

export default mongoose.models.Purchase || mongoose.model('Purchase', purchaseSchema);