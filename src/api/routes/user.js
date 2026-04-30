import express from 'express';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Package from '../models/Package.js';
import Setting from '../models/Setting.js';
import Transaction from '../models/Transaction.js';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const router = express.Router();

// ============ PUBLIC SETTINGS ============
router.get('/public-settings', async (req, res) => {
  try {
    const keys = ['promoBannerEnabled', 'promoBannerText', 'promoBannerAmount', 'promoBannerCode'];
    const settings = await Setting.find({ key: { $in: keys } });
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ BANNERS (Public) ============
import Banner from '../models/Banner.js';
router.get('/banners', async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CATEGORIES (Public) ============
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ PRODUCTS ============
router.get('/products', async (req, res) => {
  try {
    const { category, mainCategory, adType, featured, limit, search, lat, lng, nearby } = req.query;
    let query = { status: 'active' };

    if (lat && lng && nearby === 'true') {
      query.location = {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: 10000 // 10 km
        }
      };
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { brand: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
      ];
    }

    if (category) query.category = category;
    if (mainCategory && mainCategory !== 'all') query.mainCategory = mainCategory;
    if (adType) query.adType = adType;
    if (featured === 'true') query.isFeatured = true;

    let q = Product.find(query).sort({ sellerPlanLevel: -1, isFeatured: -1, createdAt: -1 });
    if (limit) q = q.limit(parseInt(limit));

    const products = await q;
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) return res.status(404).json({ error: 'Product not found' });

    if (product.sellerId) {
      const seller = await User.findById(product.sellerId).select('name businessName cityName sellerPlan').lean();
      if (seller) {
        product.seller = seller;
      }
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/products/:id/related', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const related = await Product.find({
      _id: { $ne: product._id },
      status: 'active',
      $or: [
        { category: product.category },
        { mainCategory: product.mainCategory },
        { subcategory: product.subcategory }
      ]
    }).limit(8);
    res.json(related);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ PACKAGES (Public) ============
router.get('/packages', async (req, res) => {
  try {
    const packages = await Package.find({ isEnabled: true }).sort({ price: 1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ SELLER ============
router.post('/seller/purchase-plan', async (req, res) => {
  try {
    const { userId, packageId } = req.body;
    const pkg = await Package.findById(packageId);
    if (!pkg) return res.status(404).json({ error: 'Package not found' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const planName = pkg.price === 0 ? 'free' : pkg.name.toLowerCase().includes('starter') ? 'starter' : pkg.name.toLowerCase().includes('growth') ? 'growth' : 'pro';
    const planLevel = pkg.price === 0 ? 0 : pkg.name.toLowerCase().includes('starter') ? 1 : pkg.name.toLowerCase().includes('growth') ? 2 : 3;

    user.role = 'seller';
    user.sellerPlan = planName;
    user.isSellerActive = true;
    user.sellerPlanPurchasedAt = new Date();
    user.sellerPlanExpiresAt = new Date(Date.now() + pkg.validity * 24 * 60 * 60 * 1000);
    user.packageId = pkg._id;
    user.packageName = pkg.name;
    await user.save();

    await Product.updateMany({ sellerId: user._id }, { sellerPlanLevel: planLevel });

    if (pkg.featuredAds) {
      await Product.updateMany(
        { sellerId: user._id, status: 'active' },
        { isFeatured: true, adType: 'featured' }
      );
    }

    res.json({ message: 'Plan purchased successfully', user: { _id: user._id, name: user.name, role: user.role, sellerPlan: user.sellerPlan, isSellerActive: user.isSellerActive } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/seller/products/:sellerId', async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.params.sellerId }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/seller/products', async (req, res) => {
  try {
    const data = req.body;
    console.log('Creating seller product for user:', data.sellerId);
    const user = await User.findById(data.sellerId);
    if (!user) {
      console.error('User not found:', data.sellerId);
      return res.status(404).json({ error: 'User not found' });
    }
    if (!user.isSellerActive) {
      console.error('Seller not active:', user.email);
      return res.status(403).json({ error: 'Seller account not active. Please purchase a plan first.' });
    }

    if (user.sellerPlanExpiresAt && new Date(user.sellerPlanExpiresAt) < new Date()) {
      return res.status(403).json({ error: 'Your seller plan has expired. Please renew your plan to add products.' });
    }

    // Check listing limit if applicable (except for pro plan if it's unlimited)
    if (user.packageId) {
      const pkg = await Package.findById(user.packageId);
      if (pkg && pkg.listingLimit > 0) {
        if (user.activeListings >= pkg.listingLimit) {
          return res.status(403).json({ error: `You have reached your listing limit of ${pkg.listingLimit}. Please upgrade your plan.` });
        }
      }
    }

    const planLevel = user.sellerPlan === 'free' ? 0 : user.sellerPlan === 'starter' ? 1 : user.sellerPlan === 'growth' ? 2 : 3;
    data.sellerPlanLevel = planLevel;

    if (planLevel >= 2) {
      data.isFeatured = true;
      data.adType = 'featured';
    }

    if (data.images && data.images.length > 0 && !data.image) {
      data.image = data.images[0];
    }

    const product = new Product(data);
    await product.save();

    // Increment user active listings
    user.activeListings = (user.activeListings || 0) + 1;
    user.totalListings = (user.totalListings || 0) + 1;
    await user.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/seller/stats/:sellerId', async (req, res) => {
  try {
    const sellerId = req.params.sellerId;
    const products = await Product.find({ sellerId });
    const orders = await Order.find({ 'items.productId': { $in: products.map(p => p._id) } });

    const totalSales = orders.reduce((sum, o) => sum + (o.finalAmount || o.amount || 0), 0);
    const activeListings = products.filter(p => p.status === 'active').length;

    res.json({
      totalProducts: products.length,
      activeListings,
      totalOrders: orders.length,
      totalSales
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/seller/orders/:sellerId', async (req, res) => {
  try {
    const sellerId = req.params.sellerId;
    const products = await Product.find({ sellerId });
    const productIds = products.map(p => p._id.toString());
    const orders = await Order.find({}).sort({ createdAt: -1 });

    const sellerOrders = orders.filter(order => {
      if (!order.items || order.items.length === 0) return false;
      return order.items.some(item => productIds.includes(item.productId?.toString()));
    }).map(order => {
      const sellerItems = order.items.filter(item => productIds.includes(item.productId?.toString()));
      const sellerAmount = sellerItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      return {
        _id: order._id,
        orderId: order.orderId,
        userName: order.userName,
        userEmail: order.userEmail,
        items: sellerItems,
        amount: sellerAmount,
        status: order.status,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        shippingAddress: order.shippingAddress,
        createdAt: order.createdAt
      };
    });

    res.json(sellerOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/seller/earnings/:sellerId', async (req, res) => {
  try {
    const sellerId = req.params.sellerId;
    const products = await Product.find({ sellerId });
    const productIds = products.map(p => p._id.toString());
    const orders = await Order.find({}).sort({ createdAt: -1 });

    let totalEarnings = 0;
    let pendingEarnings = 0;
    let completedOrders = 0;
    let pendingOrders = 0;
    const monthlyData = {};

    orders.forEach(order => {
      if (!order.items) return;
      const sellerItems = order.items.filter(item => productIds.includes(item.productId?.toString()));
      if (sellerItems.length === 0) return;

      const orderAmount = sellerItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      if (order.status === 'delivered') {
        totalEarnings += orderAmount;
        completedOrders++;
      } else if (order.status !== 'cancelled') {
        pendingEarnings += orderAmount;
        pendingOrders++;
      }

      const month = new Date(order.createdAt).toLocaleString('en-IN', { month: 'short', year: 'numeric' });
      if (!monthlyData[month]) monthlyData[month] = 0;
      monthlyData[month] += orderAmount;
    });

    res.json({
      totalEarnings,
      pendingEarnings,
      completedOrders,
      pendingOrders,
      monthlyData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/seller/products/:productId', async (req, res) => {
  try {
    const existingProduct = await Product.findById(req.params.productId);
    if (!existingProduct) return res.status(404).json({ error: 'Product not found' });

    const user = await User.findById(existingProduct.sellerId);
    if (!user || !user.isSellerActive) {
      return res.status(403).json({ error: 'Seller account not active. Please purchase a plan first.' });
    }

    if (user.sellerPlanExpiresAt && new Date(user.sellerPlanExpiresAt) < new Date()) {
      return res.status(403).json({ error: 'Your seller plan has expired. Please renew your plan to edit products.' });
    }

    const product = await Product.findByIdAndUpdate(req.params.productId, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/seller/products/:productId', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/seller/profile/:sellerId', async (req, res) => {
  try {
    const seller = await User.findById(req.params.sellerId).select('-password');
    if (!seller) return res.status(404).json({ error: 'Seller not found' });
    res.json(seller);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/seller/profile/:sellerId', async (req, res) => {
  try {
    const seller = await User.findByIdAndUpdate(req.params.sellerId, req.body, { new: true }).select('-password');
    if (!seller) return res.status(404).json({ error: 'Seller not found' });
    res.json(seller);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CART ============
router.get('/cart/:userId', async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.params.userId }).populate('items.productId');
    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
      await cart.save();
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/cart/:userId/add', async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
    }

    const existingItem = cart.items.find(item => item.productId.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const product = await Product.findById(productId);
      cart.items.push({
        productId,
        quantity,
        price: product.price
      });
    }

    // Update cart totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/cart/:userId/remove/:itemId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    cart.items = cart.items.filter(item => item._id.toString() !== req.params.itemId);

    // Update cart totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/cart/:userId/clear', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/cart/:userId/update/:itemId', async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ userId: req.params.userId });
    const item = cart.items.find(item => item._id.toString() === req.params.itemId);

    if (item) {
      item.quantity = quantity;
    }

    // Update cart totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ ORDERS ============
router.get('/orders/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).populate('packageId', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/orders', async (req, res) => {
  try {
    const { userId, items, amount, finalAmount, totalAmount, shippingAddress, paymentMethod, paymentStatus } = req.body;

    const userData = await User.findById(userId);
    if (!userData) return res.status(404).json({ error: 'User not found' });

    const orderAmount = amount || finalAmount || totalAmount || 0;

    const order = new Order({
      orderId: `ORD-${Date.now()}`,
      userId,
      userName: userData.name,
      userEmail: userData.email,
      items: items || [],
      shippingAddress: shippingAddress || {},
      amount: orderAmount,
      finalAmount: orderAmount,
      paymentMethod: paymentMethod || 'cod',
      paymentStatus: paymentStatus || 'pending',
      status: paymentStatus === 'success' ? 'confirmed' : 'pending',
      invoiceNumber: `INV-${Date.now()}`
    });

    await order.save();

    await Cart.updateOne({ userId }, { items: [], totalItems: 0, totalPrice: 0 });

    // ---- Auto-create Transaction record ----
    try {
      const txnMethod = ['upi', 'card', 'netbanking', 'wallet', 'cod'].includes(paymentMethod)
        ? paymentMethod
        : 'cod';

      await Transaction.create({
        transactionId: `TXN-${Date.now()}`,
        type: 'credit',
        category: 'order_payment',
        amount: orderAmount,
        userId,
        userName: userData.name,
        status: paymentStatus === 'success' ? 'completed' : 'pending',
        method: txnMethod,
        description: `Order ${order.orderId} placed via ${txnMethod.toUpperCase()}`,
      });
    } catch (txnErr) {
      console.error('Transaction record failed (non-fatal):', txnErr.message);
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ USER PROFILE ============
router.get('/profile/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/profile/:userId', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.userId, req.body, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ RAZORPAY PAYMENT ============
router.post('/create-razorpay-order', async (req, res) => {
  try {
    const { amount } = req.body;

    // Get Razorpay keys from Settings
    const keySetting = await Setting.findOne({ key: 'razorpayKey' });
    const secretSetting = await Setting.findOne({ key: 'razorpaySecret' });

    if (!keySetting?.value || !secretSetting?.value) {
      return res.status(500).json({ error: 'Razorpay keys are not configured in Admin Settings.' });
    }

    const instance = new Razorpay({
      key_id: keySetting.value,
      key_secret: secretSetting.value,
    });

    const options = {
      amount: amount * 100, // amount in the smallest currency unit
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await instance.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to create Razorpay order' });
  }
});

router.post('/verify-razorpay-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const secretSetting = await Setting.findOne({ key: 'razorpaySecret' });
    if (!secretSetting?.value) {
      return res.status(500).json({ error: 'Razorpay secret config missing.' });
    }

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", secretSetting.value)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      return res.status(200).json({ message: "Payment verified successfully" });
    } else {
      return res.status(400).json({ error: "Invalid signature sent!" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/razorpay-key', async (req, res) => {
  try {
    const keySetting = await Setting.findOne({ key: 'razorpayKey' });
    if (!keySetting?.value) {
      return res.status(200).json({ key: null });
    }
    return res.status(200).json({ key: keySetting.value });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
