import mongoose from 'mongoose';
import Product from './src/api/models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.Mongodb_uri || 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function testProductFlow() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create a product with measurement
    const testProduct = new Product({
      name: 'Test Fabric',
      price: 100,
      mainCategory: 'home',
      measurementType: 'metre',
      measurementValue: '5',
      sellerId: new mongoose.Types.ObjectId()
    });

    const savedProduct = await testProduct.save();
    console.log('✅ Product with measurement saved:', savedProduct._id);
    console.log('Measurement:', savedProduct.measurementType, savedProduct.measurementValue);

    // Verify it exists
    const found = await Product.findById(savedProduct._id);
    if (found && found.measurementType === 'metre' && found.measurementValue === '5') {
      console.log('✅ Verification successful');
    } else {
       console.error('❌ Verification failed');
    }

    // Delete it
    await Product.findByIdAndDelete(savedProduct._id);
    console.log('✅ Product deleted successfully');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error during test:', error);
    process.exit(1);
  }
}

testProductFlow();
