import mongoose from 'mongoose';
import Product from './src/api/models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.Mongodb_urI || process.env.Mongodb_uri || 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function normalizeProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const products = await Product.find();
    console.log(`Found ${products.length} products to check.`);

    for (const p of products) {
      let changed = false;
      if (p.mainCategory && p.mainCategory !== p.mainCategory.toLowerCase()) {
        console.log(`Normalizing mainCategory for ${p.name}: ${p.mainCategory} -> ${p.mainCategory.toLowerCase()}`);
        p.mainCategory = p.mainCategory.toLowerCase();
        changed = true;
      }
      if (p.status !== 'active') { // Just to be safe for existing ones
        console.log(`Setting status active for ${p.name}`);
        p.status = 'active';
        changed = true;
      }
      if (changed) {
        await p.save();
      }
    }

    console.log('✅ Normalization complete');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

normalizeProducts();
