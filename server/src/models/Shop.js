import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema({
  name: { type: String, required: true },
  area: { type: String, required: true },
  manager: { type: String, required: true },
  status: { type: String, default: 'Open' }
});

export default mongoose.models.Shop || mongoose.model('Shop', shopSchema);