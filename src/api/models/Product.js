import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, default: '' },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  originalPrice: Number,
  discount: Number,
  category: String,
  subcategory: String,
  mainCategory: { type: String, enum: ['men', 'women', 'kids', 'home'], required: true },
  image: String,
  images: [String],
  sizes: [String],
  colors: [String],
  badge: String,
  adType: { type: String, enum: ['normal', 'featured', 'boosted', 'premium'], default: 'normal' },
  isNew: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isBoosted: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  deliveryDays: { type: Number, default: 3 },
  material: String,
  measurementType: { type: String, enum: ['metre', 'weight', 'normal'], default: 'normal' },
  measurementValue: { type: String, default: '' },
  status: { type: String, enum: ['active', 'inactive', 'draft'], default: 'active' },
  sellerId: mongoose.Schema.Types.ObjectId,
  sellerPlanLevel: { type: Number, default: 0 },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

productSchema.index({ location: '2dsphere' });


export default mongoose.model('Product', productSchema);
