import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image: String,
  price: { type: Number, required: true },
  originalPrice: Number,
  type: { type: String, enum: ['product', 'service', 'item'], default: 'product' },
  categoryId: mongoose.Schema.Types.ObjectId,
  subcategoryId: mongoose.Schema.Types.ObjectId,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: String,
  areaId: mongoose.Schema.Types.ObjectId,
  areaName: String,
  cityName: String,
  status: { type: String, enum: ['active', 'expired', 'pending', 'rejected'], default: 'active' },
  packageApplied: { type: Boolean, default: false },
  packageId: mongoose.Schema.Types.ObjectId,
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  isTopRank: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  inquiries: { type: Number, default: 0 },
  priority: { type: Number, default: 100 },
  createdAt: { type: Date, default: Date.now },
  expiresAt: Date,
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Listing', listingSchema);
