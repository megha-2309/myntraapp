import express from 'express';
import Category from '../models/Category.js';
import Package from '../models/Package.js';
import User from '../models/User.js';
import Listing from '../models/Listing.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Transaction from '../models/Transaction.js';
import Advertisement from '../models/Advertisement.js';
import { State, City, Area } from '../models/Location.js';
import Setting from '../models/Setting.js';
import Banner from '../models/Banner.js';

const router = express.Router();

// ============ BANNERS (Admin) ============
router.get('/banners', async (req, res) => {
  try {
    const banners = await Banner.find().sort({ order: 1, createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/banners', async (req, res) => {
  try {
    const banner = new Banner(req.body);
    await banner.save();
    res.status(201).json(banner);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/banners/:id', async (req, res) => {
  try {
    const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(banner);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/banners/:id', async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Banner deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ============ PRODUCTS (Admin) ============
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/products', async (req, res) => {
  try {
    const data = req.body;
    if (data.images && data.images.length > 0 && !data.image) {
      data.image = data.images[0];
    }
    if (data.mainCategory) data.mainCategory = data.mainCategory.toLowerCase();
    if (data.adType) data.adType = data.adType.toLowerCase();
    
    if (data.adType === 'featured') data.isFeatured = true;
    if (data.adType === 'boosted') data.isBoosted = true;
    if (data.adType === 'premium') data.isPremium = true;
    const product = new Product(data);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/products/:id', async (req, res) => {
  try {
    const data = req.body;
    if (data.images && data.images.length > 0) {
      data.image = data.images[0];
    }
    if (data.mainCategory) data.mainCategory = data.mainCategory.toLowerCase();
    if (data.adType) data.adType = data.adType.toLowerCase();

    data.isFeatured = data.adType === 'featured';
    data.isBoosted = data.adType === 'boosted';
    data.isPremium = data.adType === 'premium';
    data.updatedAt = new Date();
    const product = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product && product.sellerId) {
      await User.findByIdAndUpdate(product.sellerId, {
        $inc: { activeListings: -1 }
      });
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CATEGORIES ============
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/categories', async (req, res) => {
  try {
    const { name, icon, type, parentId, mainCategoryId, subCategoryId } = req.body;

    if (type === 'sub') {
      const parent = await Category.findById(parentId);
      if (!parent) return res.status(404).json({ message: 'Main category not found' });
      parent.subCategories.push({ name });
      await parent.save();
      return res.status(201).json(parent);
    }

    if (type === 'micro') {
      const parent = await Category.findById(mainCategoryId);
      if (!parent) return res.status(404).json({ message: 'Main category not found' });

      const sub = parent.subCategories.id(subCategoryId);
      if (!sub) return res.status(404).json({ message: 'Sub-category not found' });

      sub.microCategories.push({ name });
      await parent.save();
      return res.status(201).json(parent);
    }

    // Default: create main category
    const category = new Category({ name, icon });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/categories/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/categories/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ PACKAGES ============
router.get('/packages', async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/packages', async (req, res) => {
  try {
    const pkg = new Package(req.body);
    await pkg.save();
    res.status(201).json(pkg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/packages/:id', async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(pkg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/packages/:id', async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: 'Package deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ USERS ============
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ LISTINGS ============
router.get('/listings', async (req, res) => {
  try {
    const listings = await Listing.find().populate('userId', 'name email');
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/listings/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('userId', 'name email');
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/listings', async (req, res) => {
  try {
    const listing = new Listing(req.body);
    await listing.save();
    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/listings/:id', async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/listings/:id', async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ ORDERS ============
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'name email').populate('packageId', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('userId', 'name email').populate('packageId', 'name price');
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ TRANSACTIONS ============
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find().populate('userId', 'name email');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/transactions', async (req, res) => {
  try {
    const transaction = new Transaction(req.body);
    await transaction.save();
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ ADVERTISEMENTS ============
router.get('/advertisements', async (req, res) => {
  try {
    const ads = await Advertisement.find().populate('userId', 'name').populate('listingId', 'title');
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/advertisements', async (req, res) => {
  try {
    const ad = new Advertisement(req.body);
    await ad.save();
    res.status(201).json(ad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/advertisements/:id', async (req, res) => {
  try {
    const ad = await Advertisement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(ad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ LOCATIONS (States, Cities, Areas) ============
router.get('/locations/states', async (req, res) => {
  try {
    const states = await State.find().populate('cities.areas');
    res.json(states);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/locations/states', async (req, res) => {
  try {
    const state = new State(req.body);
    await state.save();
    res.status(201).json(state);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ SETTINGS ============
router.get('/settings', async (req, res) => {
  try {
    const settings = await Setting.find();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/settings', async (req, res) => {
  try {
    const { key, value } = req.body;
    const setting = await Setting.findOneAndUpdate(
      { key },
      { value },
      { new: true, upsert: true }
    );
    res.json(setting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
