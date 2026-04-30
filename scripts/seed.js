import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// Import models
import Category from './src/api/models/Category.js';
import Package from './src/api/models/Package.js';
import User from './src/api/models/User.js';
import Listing from './src/api/models/Listing.js';
import Product from './src/api/models/Product.js';
import { State, City, Area } from './src/api/models/Location.js';
import Order from './src/api/models/Order.js';
import Transaction from './src/api/models/Transaction.js';
import Advertisement from './src/api/models/Advertisement.js';

const MONGODB_URI = process.env.Mongodb_urI || process.env.Mongodb_uri || 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connected');

    // Clear existing data
    console.log('🗑️ Clearing existing data...');
    await Promise.all([
      Category.deleteMany({}),
      Package.deleteMany({}),
      User.deleteMany({}),
      Listing.deleteMany({}),
      Product.deleteMany({}),
      State.deleteMany({}),
      City.deleteMany({}),
      Area.deleteMany({}),
      Order.deleteMany({}),
      Transaction.deleteMany({}),
      Advertisement.deleteMany({}),
    ]);

    // ============ SEED CATEGORIES ============
    console.log('📦 Seeding categories...');
    const categories = await Category.insertMany([
      {
        name: 'Men',
        icon: 'User',
        subCategories: [
          {
            name: 'Topwear',
            microCategories: [
              { name: 'T-Shirts', listingCount: 245 },
              { name: 'Casual Shirts', listingCount: 178 },
              { name: 'Formal Shirts', listingCount: 156 },
              { name: 'Sweatshirts', listingCount: 89 },
            ],
          },
          {
            name: 'Bottomwear',
            microCategories: [
              { name: 'Jeans', listingCount: 234 },
              { name: 'Casual Trousers', listingCount: 167 },
              { name: 'Formal Trousers', listingCount: 145 },
            ],
          },
        ],
      },
      {
        name: 'Women',
        icon: 'Users',
        subCategories: [
          {
            name: 'Indian Wear',
            microCategories: [
              { name: 'Kurtas & Suits', listingCount: 234 },
              { name: 'Sarees', listingCount: 189 },
              { name: 'Lehngas', listingCount: 67 },
            ],
          },
          {
            name: 'Western Wear',
            microCategories: [
              { name: 'Dresses', listingCount: 267 },
              { name: 'Tops', listingCount: 234 },
              { name: 'Jeans', listingCount: 178 },
            ],
          },
        ],
      },
      {
        name: 'Kids',
        icon: 'Baby',
        subCategories: [
          {
            name: 'Boys Clothing',
            microCategories: [
              { name: 'T-Shirts', listingCount: 189 },
              { name: 'Shorts', listingCount: 134 },
              { name: 'Ethnic Wear', listingCount: 89 },
            ],
          },
          {
            name: 'Girls Clothing',
            microCategories: [
              { name: 'Dresses', listingCount: 234 },
              { name: 'Tops', listingCount: 178 },
              { name: 'Ethnic Wear', listingCount: 134 },
            ],
          },
        ],
      },
      {
        name: 'Home',
        icon: 'Home',
        subCategories: [
          {
            name: 'Bed',
            microCategories: [
              { name: 'Bed Sheets', listingCount: 234 },
              { name: 'Bedding Sets', listingCount: 178 },
              { name: 'Blankets', listingCount: 145 },
            ],
          },
          {
            name: 'Kitchen',
            microCategories: [
              { name: 'Dinnerware', listingCount: 156 },
              { name: 'Cups & Mugs', listingCount: 178 },
            ],
          },
        ],
      },
    ]);
    console.log(`✅ Added ${categories.length} categories`);

    // ============ SEED PACKAGES ============
    console.log('📦 Seeding packages...');
    const packages = await Package.insertMany([
      {
        name: 'Free Trial',
        price: 0,
        validity: 30,
        listingLimit: 3,
        featuredAds: false,
        featuredAdsCount: 0,
        bestSellerOption: false,
        bestSellerCount: 0,
        topRankOption: false,
        topRankCount: 0,
        features: ['Up to 3 listings', '30 days validity', 'Basic visibility'],
        isEnabled: true,
        isPopular: false,
        subscriberCount: 540,
        totalRevenue: 0,
      },
      {
        name: 'Starter',
        price: 499,
        validity: 30,
        listingLimit: 10,
        featuredAds: false,
        featuredAdsCount: 0,
        bestSellerOption: false,
        bestSellerCount: 0,
        topRankOption: false,
        topRankCount: 0,
        features: ['Up to 10 listings', '30 days validity', 'Email support'],
        isEnabled: true,
        isPopular: false,
        subscriberCount: 156,
        totalRevenue: 77844,
      },
      {
        name: 'Growth',
        price: 1499,
        validity: 30,
        listingLimit: 25,
        featuredAds: true,
        featuredAdsCount: 5,
        bestSellerOption: true,
        bestSellerCount: 3,
        topRankOption: false,
        topRankCount: 0,
        features: ['Up to 25 listings', '5 Featured Ads', '3 Best Seller spots', 'Priority support'],
        isEnabled: true,
        isPopular: true,
        subscriberCount: 234,
        totalRevenue: 350766,
      },
      {
        name: 'Pro',
        price: 2999,
        validity: 30,
        listingLimit: 100,
        featuredAds: true,
        featuredAdsCount: 15,
        bestSellerOption: true,
        bestSellerCount: 10,
        topRankOption: true,
        topRankCount: 5,
        features: ['Up to 100 listings', '15 Featured Ads', '10 Best Seller spots', '5 Top Rank', '24/7 Premium support'],
        isEnabled: true,
        isPopular: false,
        subscriberCount: 89,
        totalRevenue: 266911,
      },
    ]);
    console.log(`✅ Added ${packages.length} packages`);

    // ============ SEED ADMIN USER ============
    console.log('👤 Seeding admin user...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@vibrantkids.com',
      password: adminPassword,
      phone: '+91 98765 43210',
      businessName: 'Vibrant Kids Admin',
      status: 'active',
      role: 'admin',
      totalListings: 0,
      activeListings: 0,
      walletBalance: 0,
    });
    console.log(`✅ Admin created with email: admin@vibrantkids.com, password: admin123`);

    // ============ SEED SELLERS ============
    console.log('👥 Seeding seller users...');
    const sellerPassword = await bcrypt.hash('seller123', 10);
    const sellers = await User.insertMany([
      {
        name: 'Rahul Sharma',
        email: 'rahul@seller.com',
        password: sellerPassword,
        phone: '+91 98765 43210',
        businessName: "Rahul's Accessories",
        areaName: 'Andheri',
        cityName: 'Mumbai',
        status: 'active',
        role: 'seller',
        totalListings: 5,
        activeListings: 5,
        packageName: 'Growth',
        packageExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        walletBalance: 4500,
      },
      {
        name: 'Priya Patel',
        email: 'priya@seller.com',
        password: sellerPassword,
        phone: '+91 87654 32109',
        businessName: 'Priya Fashion Hub',
        areaName: 'Koramangala',
        cityName: 'Bangalore',
        status: 'active',
        role: 'seller',
        totalListings: 8,
        activeListings: 7,
        packageName: 'Pro',
        packageExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        walletBalance: 12500,
      },
      {
        name: 'Amit Kumar',
        email: 'amit@seller.com',
        password: sellerPassword,
        phone: '+91 76543 21098',
        businessName: 'Kumar Electronics',
        areaName: 'Connaught Place',
        cityName: 'New Delhi',
        status: 'active',
        role: 'seller',
        totalListings: 3,
        activeListings: 3,
        packageName: 'Starter',
        packageExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        walletBalance: 800,
      },
    ]);
    console.log(`✅ Added ${sellers.length} sellers`);

    // ============ SEED PRODUCTS ============
    console.log('📝 Seeding products...');
    const products = await Product.insertMany([
      {
        name: 'Rainbow Rain Boots',
        brand: 'TinySteps',
        description: 'Colorful waterproof rain boots for kids. Perfect for rainy days with non-slip soles and easy pull-on design.',
        category: 'Footwear',
        subcategory: 'Rain Boots',
        mainCategory: 'kids',
        price: 2699,
        originalPrice: 3299,
        discount: 18,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop'],
        sizes: ['5', '6', '7', '8', '9'],
        colors: ['Rainbow', 'Pink', 'Blue'],
        badge: 'LOCAL DELIVERY',
        adType: 'featured',
        isFeatured: true,
        rating: 4.5,
        reviews: 128,
        stock: 50,
        deliveryDays: 3,
        material: 'PVC Waterproof',
        status: 'active',
        sellerId: sellers[0]._id,
      },
      {
        name: 'Cozy Knit Sweater',
        brand: 'WinterBuds',
        description: 'Soft and warm knitted sweater for children. Made with premium cotton blend for maximum comfort.',
        category: 'Winter Collection',
        subcategory: 'Sweaters',
        mainCategory: 'kids',
        price: 2299,
        originalPrice: 2899,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop'],
        sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
        colors: ['Cream', 'Grey', 'Navy'],
        adType: 'boosted',
        isBoosted: true,
        rating: 4.3,
        reviews: 89,
        stock: 30,
        deliveryDays: 4,
        material: 'Cotton Blend',
        status: 'active',
        sellerId: sellers[0]._id,
      },
      {
        name: 'Classic Polo T-Shirt',
        brand: 'UrbanFit',
        description: 'Premium quality polo t-shirt with breathable fabric. Perfect for casual and semi-formal occasions.',
        category: 'T-Shirts',
        subcategory: 'Polo',
        mainCategory: 'men',
        price: 1299,
        originalPrice: 1599,
        discount: 19,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Navy', 'Red'],
        isNew: true,
        adType: 'premium',
        isPremium: true,
        rating: 4.7,
        reviews: 245,
        stock: 100,
        deliveryDays: 2,
        material: '100% Cotton',
        status: 'active',
        sellerId: sellers[1]._id,
      },
      {
        name: 'Floral Maxi Dress',
        brand: 'GlamHer',
        description: 'Elegant floral printed maxi dress with flowing silhouette. Perfect for summer parties and casual outings.',
        category: 'Dresses',
        subcategory: 'Maxi',
        mainCategory: 'women',
        price: 2799,
        originalPrice: 3499,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Floral Pink', 'Floral Blue', 'Floral Yellow'],
        isNew: true,
        adType: 'featured',
        isFeatured: true,
        rating: 4.6,
        reviews: 167,
        stock: 45,
        deliveryDays: 3,
        material: 'Georgette',
        status: 'active',
        sellerId: sellers[1]._id,
      },
      {
        name: 'Cotton Bedsheet Set',
        brand: 'HomeNest',
        description: 'Premium 300 thread count cotton bedsheet set with 2 pillow covers. Soft, breathable and durable.',
        category: 'Bedding',
        subcategory: 'Bedsheets',
        mainCategory: 'home',
        price: 1999,
        originalPrice: 2499,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=500&fit=crop'],
        sizes: ['Single', 'Double', 'Queen', 'King'],
        colors: ['White', 'Beige', 'Blue'],
        isNew: true,
        adType: 'normal',
        rating: 4.4,
        reviews: 312,
        stock: 60,
        deliveryDays: 5,
        material: '100% Cotton',
        status: 'active',
        sellerId: sellers[2]._id,
      },
      {
        name: 'Denim Jacket Kids',
        brand: 'TinySteps',
        description: 'Trendy denim jacket for kids with stylish patches and comfortable fit.',
        category: 'Jackets',
        subcategory: 'Denim',
        mainCategory: 'kids',
        price: 1899,
        originalPrice: 2399,
        discount: 21,
        image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=500&fit=crop'],
        sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
        colors: ['Light Blue', 'Dark Blue'],
        adType: 'premium',
        isPremium: true,
        rating: 4.2,
        reviews: 76,
        stock: 35,
        deliveryDays: 3,
        material: 'Denim',
        status: 'active',
        sellerId: sellers[0]._id,
      },
      {
        name: 'Formal Slim Fit Shirt',
        brand: 'UrbanFit',
        description: 'Crisp formal shirt with wrinkle-free fabric. Perfect for office and formal events.',
        category: 'Shirts',
        subcategory: 'Formal',
        mainCategory: 'men',
        price: 1799,
        originalPrice: 2199,
        discount: 18,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Light Blue', 'Pink'],
        adType: 'boosted',
        isBoosted: true,
        rating: 4.5,
        reviews: 198,
        stock: 80,
        deliveryDays: 2,
        material: 'Cotton Blend',
        status: 'active',
        sellerId: sellers[1]._id,
      },
      {
        name: 'Embroidered Kurti',
        brand: 'GlamHer',
        description: 'Beautiful embroidered kurti with intricate threadwork. Perfect for festive occasions.',
        category: 'Indian Wear',
        subcategory: 'Kurtis',
        mainCategory: 'women',
        price: 1599,
        originalPrice: 1999,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1583391733981-8b530b07b5e6?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1583391733981-8b530b07b5e6?w=400&h=500&fit=crop'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Red', 'Green', 'Blue', 'Yellow'],
        adType: 'premium',
        isPremium: true,
        rating: 4.8,
        reviews: 324,
        stock: 55,
        deliveryDays: 4,
        material: 'Rayon',
        status: 'active',
        sellerId: sellers[1]._id,
      },
      {
        name: 'Decorative Cushion Cover Set',
        brand: 'HomeNest',
        description: 'Set of 5 decorative cushion covers with contemporary designs. Zip closure for easy use.',
        category: 'Home Decor',
        subcategory: 'Cushions',
        mainCategory: 'home',
        price: 899,
        originalPrice: 1199,
        discount: 25,
        image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1567016432779-094069958ea5?w=400&h=500&fit=crop'],
        sizes: ['16x16 inch', '18x18 inch'],
        colors: ['Multicolor', 'Earth Tones', 'Pastel'],
        adType: 'boosted',
        isBoosted: true,
        rating: 4.1,
        reviews: 156,
        stock: 100,
        deliveryDays: 5,
        material: 'Polyester',
        status: 'active',
        sellerId: sellers[2]._id,
      },
      {
        name: 'Party Frock Girls',
        brand: 'TinySteps',
        description: 'Beautiful party frock with sequin detailing and tulle layers. Perfect for celebrations.',
        category: 'Dresses',
        subcategory: 'Party Wear',
        mainCategory: 'kids',
        price: 1999,
        originalPrice: 2699,
        discount: 26,
        image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=500&fit=crop'],
        sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
        colors: ['Pink', 'White', 'Lavender'],
        adType: 'featured',
        isFeatured: true,
        rating: 4.6,
        reviews: 203,
        stock: 40,
        deliveryDays: 3,
        material: 'Net & Satin',
        status: 'active',
        sellerId: sellers[0]._id,
      },
      {
        name: 'Casual Chinos',
        brand: 'UrbanFit',
        description: 'Comfortable stretch chinos with modern fit. Versatile for work and weekend wear.',
        category: 'Trousers',
        subcategory: 'Chinos',
        mainCategory: 'men',
        price: 1499,
        originalPrice: 1899,
        discount: 21,
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop'],
        sizes: ['28', '30', '32', '34', '36'],
        colors: ['Beige', 'Olive', 'Navy', 'Black'],
        adType: 'featured',
        isFeatured: true,
        rating: 4.4,
        reviews: 178,
        stock: 90,
        deliveryDays: 2,
        material: 'Cotton Stretch',
        status: 'active',
        sellerId: sellers[1]._id,
      },
      {
        name: 'Silk Saree',
        brand: 'GlamHer',
        description: 'Exquisite silk saree with golden zari border. A timeless piece for festive occasions.',
        category: 'Indian Wear',
        subcategory: 'Sarees',
        mainCategory: 'women',
        price: 4999,
        originalPrice: 6999,
        discount: 29,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop'],
        sizes: ['Free Size'],
        colors: ['Red', 'Blue', 'Green', 'Purple'],
        adType: 'boosted',
        isBoosted: true,
        rating: 4.9,
        reviews: 412,
        stock: 25,
        deliveryDays: 5,
        material: 'Pure Silk',
        status: 'active',
        sellerId: sellers[1]._id,
      },
    ]);
    console.log(`✅ Added ${products.length} products`);

    // ============ SEED LISTINGS ============
    console.log('📋 Seeding listings...');
    const listings = await Listing.insertMany([
      {
        title: 'Gold Chain Necklace - Premium Quality',
        description: 'Beautiful 22K gold chain necklace',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop',
        price: 24999,
        type: 'product',
        userId: sellers[0]._id,
        userName: sellers[0].name,
        areaName: 'Andheri',
        cityName: 'Mumbai',
        status: 'active',
        isFeatured: true,
        isBestSeller: true,
        isTopRank: false,
        views: 1234,
        inquiries: 45,
        priority: 1,
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        expiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Designer Leather Handbag',
        description: 'Premium leather handbag with multiple compartments',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop',
        price: 4599,
        type: 'product',
        userId: sellers[1]._id,
        userName: sellers[1].name,
        areaName: 'Koramangala',
        cityName: 'Bangalore',
        status: 'active',
        isFeatured: true,
        isBestSeller: false,
        isTopRank: true,
        views: 987,
        inquiries: 34,
        priority: 2,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        expiresAt: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Smart Fitness Watch',
        description: 'Advanced fitness tracking smartwatch',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
        price: 8999,
        type: 'product',
        userId: sellers[2]._id,
        userName: sellers[2].name,
        areaName: 'Connaught Place',
        cityName: 'New Delhi',
        status: 'active',
        isFeatured: false,
        isBestSeller: false,
        isTopRank: false,
        views: 456,
        inquiries: 12,
        priority: 10,
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        expiresAt: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Playful Denim Set',
        description: 'Comfortable denim clothing set for kids',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
        price: 2499,
        type: 'product',
        userId: sellers[0]._id,
        userName: sellers[0].name,
        areaName: 'Andheri',
        cityName: 'Mumbai',
        status: 'active',
        isFeatured: false,
        isBestSeller: true,
        isTopRank: false,
        views: 678,
        inquiries: 23,
        priority: 5,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        expiresAt: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Added ${listings.length} listings`);

    // ============ SEED ORDERS ============
    console.log('🛒 Seeding orders...');
    const orders = await Order.insertMany([
      {
        orderId: 'ORD-2024-001',
        userId: sellers[0]._id,
        userName: sellers[0].name,
        userEmail: sellers[0].email,
        packageName: 'Growth',
        amount: 1499,
        finalAmount: 1499,
        paymentMethod: 'upi',
        paymentStatus: 'success',
        status: 'confirmed',
        invoiceNumber: 'INV-2024-001',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: 'ORD-2024-002',
        userId: sellers[1]._id,
        userName: sellers[1].name,
        userEmail: sellers[1].email,
        packageName: 'Pro',
        amount: 2999,
        discount: 299,
        finalAmount: 2700,
        paymentMethod: 'card',
        paymentStatus: 'success',
        status: 'confirmed',
        invoiceNumber: 'INV-2024-002',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: 'ORD-2024-003',
        userId: sellers[2]._id,
        userName: sellers[2].name,
        userEmail: sellers[2].email,
        packageName: 'Starter',
        amount: 499,
        finalAmount: 499,
        paymentMethod: 'netbanking',
        paymentStatus: 'pending',
        status: 'pending',
        invoiceNumber: 'INV-2024-003',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Added ${orders.length} orders`);

    // ============ SEED TRANSACTIONS ============
    console.log('💰 Seeding transactions...');
    const transactions = await Transaction.insertMany([
      {
        transactionId: 'TXN-2024-001',
        type: 'credit',
        category: 'package_purchase',
        amount: 1499,
        userId: sellers[0]._id,
        userName: sellers[0].name,
        packageName: 'Growth',
        status: 'completed',
        method: 'upi',
        description: 'Package purchase - Growth Plan',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      },
      {
        transactionId: 'TXN-2024-002',
        type: 'credit',
        category: 'package_purchase',
        amount: 2700,
        userId: sellers[1]._id,
        userName: sellers[1].name,
        packageName: 'Pro',
        status: 'completed',
        method: 'card',
        description: 'Package purchase - Pro Plan (10% discount applied)',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        transactionId: 'TXN-2024-003',
        type: 'credit',
        category: 'wallet_topup',
        amount: 5000,
        userId: sellers[0]._id,
        userName: sellers[0].name,
        status: 'completed',
        method: 'netbanking',
        description: 'Wallet top-up',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Added ${transactions.length} transactions`);

    // ============ SEED ADVERTISEMENTS ============
    console.log('📢 Seeding advertisements...');
    const advertisements = await Advertisement.insertMany([
      {
        listingId: listings[0]._id,
        listingTitle: listings[0].title,
        userId: sellers[0]._id,
        userName: sellers[0].name,
        type: 'featured',
        priority: 1,
        impressions: 12500,
        clicks: 890,
        ctr: 7.12,
        status: 'active',
        startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      },
      {
        listingId: listings[1]._id,
        listingTitle: listings[1].title,
        userId: sellers[1]._id,
        userName: sellers[1].name,
        type: 'toprank',
        priority: 1,
        impressions: 9800,
        clicks: 567,
        ctr: 5.79,
        status: 'active',
        startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      },
      {
        listingId: listings[3]._id,
        listingTitle: listings[3].title,
        userId: sellers[0]._id,
        userName: sellers[0].name,
        type: 'bestseller',
        priority: 2,
        impressions: 8700,
        clicks: 456,
        ctr: 5.24,
        status: 'active',
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Added ${advertisements.length} advertisements`);

    console.log('\n' + '='.repeat(60));
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log('\n📋 ADMIN CREDENTIALS:');
    console.log('   Email: admin@vibrantkids.com');
    console.log('   Password: admin123');
    console.log('\n👥 SELLER CREDENTIALS:');
    console.log('   1. Email: rahul@seller.com | Password: seller123');
    console.log('   2. Email: priya@seller.com | Password: seller123');
    console.log('   3. Email: amit@seller.com | Password: seller123');
    console.log('\n📊 DATA ADDED:');
    console.log(`   - ${categories.length} Categories with subcategories`);
    console.log(`   - ${packages.length} Seller Packages`);
    console.log(`   - 1 Admin User`);
    console.log(`   - ${sellers.length} Seller Users`);
    console.log(`   - ${products.length} Products`);
    console.log(`   - ${listings.length} Listings`);
    console.log(`   - ${orders.length} Orders`);
    console.log(`   - ${transactions.length} Transactions`);
    console.log(`   - ${advertisements.length} Advertisements`);
    console.log('='.repeat(60) + '\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
