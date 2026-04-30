import mongoose from 'mongoose';

const microCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  listingCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const subCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  microCategories: [microCategorySchema],
  createdAt: { type: Date, default: Date.now }
});

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  icon: String,
  subCategories: [subCategorySchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Category', categorySchema);
