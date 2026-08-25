import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  shop: { type: String, required: true },
  name: { type: String, required: true },
  rate: { type: Number, required: true },
  unit: { type: String, required: true }
});

export default mongoose.models.Item || mongoose.model('Item', itemSchema);