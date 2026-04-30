import mongoose from 'mongoose';

const advertisementSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  listingTitle: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: String,
  type: { type: String, enum: ['featured', 'bestseller', 'toprank'], required: true },
  priority: { type: Number, default: 100 },
  impressions: { type: Number, default: 0 },
  clicks: { type: Number, default: 0 },
  ctr: { type: Number, default: 0 }, // Click Through Rate
  status: { type: String, enum: ['active', 'paused', 'expired'], default: 'active' },
  startDate: Date,
  endDate: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Advertisement', advertisementSchema);
