import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  validity: { type: Number, required: true }, // days
  listingLimit: { type: Number, required: true },
  featuredAds: { type: Boolean, default: false },
  featuredAdsCount: { type: Number, default: 0 },
  bestSellerOption: { type: Boolean, default: false },
  bestSellerCount: { type: Number, default: 0 },
  topRankOption: { type: Boolean, default: false },
  topRankCount: { type: Number, default: 0 },
  features: [String],
  isEnabled: { type: Boolean, default: true },
  isPopular: { type: Boolean, default: false },
  subscriberCount: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Package', packageSchema);
