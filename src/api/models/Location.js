import mongoose from 'mongoose';

const areaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'City', required: true },
  pincode: String,
  listingCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const citySchema = new mongoose.Schema({
  name: { type: String, required: true },
  stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'State', required: true },
  areas: [areaSchema],
  createdAt: { type: Date, default: Date.now }
});

const stateSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  cities: [citySchema],
  createdAt: { type: Date, default: Date.now }
});

export const Area = mongoose.model('Area', areaSchema);
export const City = mongoose.model('City', citySchema);
export const State = mongoose.model('State', stateSchema);
