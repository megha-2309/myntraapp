import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    offerText: { type: String, default: 'Savings Worth Crushing On' },
    offer: { type: String, required: true },
    cta: { type: String, default: 'Shop Now' },
    image: { type: String, required: true },
    gradient: { type: String, default: 'from-pink-500/90 to-purple-600/90' },
    link: { type: String, default: '/category/fashion' },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Banner', bannerSchema);
