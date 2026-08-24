import mongoose from 'mongoose';

const guardSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Standby', 'Alert'], default: 'Active' },
  wingSector: { type: String, required: true },
  lastChecked: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Guard', guardSchema);
