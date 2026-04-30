import mongoose from 'mongoose';
import Setting from './src/api/models/Setting.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.Mongodb_uri || 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function seedRazorpayKeys() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const keys = [
      { key: 'razorpayKey', value: 'rzp_test_SXMExKUBIEgHoG' },
      { key: 'razorpaySecret', value: 'PAK8UkUNr8K91z59Y7hQQERB' }
    ];

    for (const { key, value } of keys) {
      await Setting.findOneAndUpdate(
        { key },
        { value },
        { upsert: true, new: true }
      );
      console.log(`✅ Setting updated: ${key}`);
    }

    console.log('✅ Razorpay keys seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding Razorpay keys:', error);
    process.exit(1);
  }
}

seedRazorpayKeys();
