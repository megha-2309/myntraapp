import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, default: '' },
  phone: { type: String, required: true },
  password: { type: String },
  businessName: String,
  areaId: mongoose.Schema.Types.ObjectId,
  areaName: String,
  cityName: String,
  address: String,
  status: { type: String, enum: ['active', 'inactive', 'blocked'], default: 'active' },
  totalListings: { type: Number, default: 0 },
  activeListings: { type: Number, default: 0 },
  packageId: mongoose.Schema.Types.ObjectId,
  packageName: String,
  packageExpiresAt: Date,
  walletBalance: { type: Number, default: 0 },
  role: { type: String, enum: ['user', 'seller', 'admin'], default: 'user' },
  sellerPlan: { type: String, enum: ['none', 'free', 'starter', 'growth', 'pro'], default: 'none' },
  sellerPlanPurchasedAt: Date,
  sellerPlanExpiresAt: Date,
  isSellerActive: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
