import mongoose from 'mongoose';
import Product from './src/api/models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.Mongodb_urI || process.env.Mongodb_uri || 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function checkProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const count = await Product.countDocuments();
    console.log('Total products in DB:', count);

    const products = await Product.find().limit(5);
    console.log('Sample products:');
    products.forEach(p => {
      console.log(`- ${p.name} | Category: ${p.category} | Main: ${p.mainCategory} | Status: ${p.status}`);
    });

    const activeCount = await Product.countDocuments({ status: 'active' });
    console.log('Active products (lowercase "active"):', activeCount);

    const ActiveCount = await Product.countDocuments({ status: 'Active' });
    console.log('Active products (Titlecase "Active"):', ActiveCount);

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

checkProducts();
