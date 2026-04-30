import axios from 'axios';

// Use Vite's import.meta.env for browser-side environment variables
// Falls back to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============ AUTH ENDPOINTS ============
export const auth = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  adminLogin: (data: any) => api.post('/auth/admin-login', data),
  verify: (token: string) => api.post('/auth/verify', { token }),
  sendOtp: (phone: string) => api.post('/auth/send-otp', { phone }),
  verifyOtp: (phone: string, otp: string) => api.post('/auth/verify-otp', { phone, otp }),
};

// ============ ADMIN ENDPOINTS ============
export const admin = {
  // Products
  getProducts: () => api.get('/admin/products'),
  getProduct: (id: string) => api.get(`/admin/products/${id}`),
  createProduct: (data: any) => api.post('/admin/products', data),
  updateProduct: (id: string, data: any) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/admin/products/${id}`),

  // Categories
  getCategories: () => api.get('/admin/categories'),
  createCategory: (data: any) => api.post('/admin/categories', data),
  updateCategory: (id: string, data: any) => api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id: string) => api.delete(`/admin/categories/${id}`),

  // Packages
  getPackages: () => api.get('/admin/packages'),
  createPackage: (data: any) => api.post('/admin/packages', data),
  updatePackage: (id: string, data: any) => api.put(`/admin/packages/${id}`, data),
  deletePackage: (id: string) => api.delete(`/admin/packages/${id}`),

  // Users
  getUsers: () => api.get('/admin/users'),
  getUser: (id: string) => api.get(`/admin/users/${id}`),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  // Listings
  getListings: () => api.get('/admin/listings'),
  getListing: (id: string) => api.get(`/admin/listings/${id}`),
  createListing: (data: any) => api.post('/admin/listings', data),
  updateListing: (id: string, data: any) => api.put(`/admin/listings/${id}`, data),
  deleteListing: (id: string) => api.delete(`/admin/listings/${id}`),

  // Orders
  getOrders: () => api.get('/admin/orders'),
  getOrder: (id: string) => api.get(`/admin/orders/${id}`),
  createOrder: (data: any) => api.post('/admin/orders', data),
  updateOrder: (id: string, data: any) => api.put(`/admin/orders/${id}`, data),

  // Transactions
  getTransactions: () => api.get('/admin/transactions'),
  createTransaction: (data: any) => api.post('/admin/transactions', data),

  // Advertisements
  getAdvertisements: () => api.get('/admin/advertisements'),
  createAdvertisement: (data: any) => api.post('/admin/advertisements', data),
  updateAdvertisement: (id: string, data: any) => api.put(`/admin/advertisements/${id}`, data),

  // Locations
  getLocations: () => api.get('/admin/locations/states'),
  createLocation: (data: any) => api.post('/admin/locations/states', data),

  // Settings
  getSettings: () => api.get('/admin/settings'),
  updateSetting: (key: string, value: any) => api.post('/admin/settings', { key, value }),

  // Banners
  getBanners: () => api.get('/admin/banners'),
  createBanner: (data: any) => api.post('/admin/banners', data),
  updateBanner: (id: string, data: any) => api.put(`/admin/banners/${id}`, data),
  deleteBanner: (id: string) => api.delete(`/admin/banners/${id}`),
};

// ============ USER ENDPOINTS ============
export const user = {
  // Categories
  getCategories: () => api.get('/user/categories'),

  // Products
  getProducts: (params?: any) => api.get('/user/products', { params }),
  getProduct: (id: string) => api.get(`/user/products/${id}`),
  getRelatedProducts: (id: string) => api.get(`/user/products/${id}/related`),
  createProduct: (data: any) => api.post('/user/products', data),
  updateProduct: (id: string, data: any) => api.put(`/user/products/${id}`, data),

  // Cart
  getCart: (userId: string) => api.get(`/user/cart/${userId}`),
  addToCart: (userId: string, data: any) => api.post(`/user/cart/${userId}/add`, data),
  removeFromCart: (userId: string, itemId: string) => api.post(`/user/cart/${userId}/remove/${itemId}`),
  clearCart: (userId: string) => api.post(`/user/cart/${userId}/clear`),
  updateCart: (userId: string, itemId: string, data: any) => api.put(`/user/cart/${userId}/update/${itemId}`, data),

  // Orders
  getUserOrders: (userId: string) => api.get(`/user/orders/user/${userId}`),
  createOrder: (data: any) => api.post('/user/orders', data),

  // Profile
  getProfile: (userId: string) => api.get(`/user/profile/${userId}`),
  updateProfile: (userId: string, data: any) => api.put(`/user/profile/${userId}`, data),

  // Packages (public)
  getPackages: () => api.get('/user/packages'),

  // Settings (public)
  getPublicSettings: () => api.get('/user/public-settings'),

  // Seller
  purchasePlan: (data: any) => api.post('/user/seller/purchase-plan', data),
  getSellerProducts: (sellerId: string) => api.get(`/user/seller/products/${sellerId}`),
  createSellerProduct: (data: any) => api.post('/user/seller/products', data),
  updateSellerProduct: (id: string, data: any) => api.put(`/user/seller/products/${id}`, data),
  deleteSellerProduct: (id: string) => api.delete(`/user/seller/products/${id}`),
  getSellerStats: (sellerId: string) => api.get(`/user/seller/stats/${sellerId}`),
  getSellerOrders: (sellerId: string) => api.get(`/user/seller/orders/${sellerId}`),
  getSellerEarnings: (sellerId: string) => api.get(`/user/seller/earnings/${sellerId}`),
  getSellerProfile: (sellerId: string) => api.get(`/user/seller/profile/${sellerId}`),
  updateSellerProfile: (sellerId: string, data: any) => api.put(`/user/seller/profile/${sellerId}`, data),

  // Razorpay
  getRazorpayKey: () => api.get('/user/razorpay-key'),
  createRazorpayOrder: (amount: number) => api.post('/user/create-razorpay-order', { amount }),
  verifyRazorpayPayment: (data: any) => api.post('/user/verify-razorpay-payment', data),

  // Banners (public)
  getBanners: () => api.get('/user/banners'),
};

// ============ CHAT ENDPOINTS ============
export const chat = {
  getConversation: (userId: string, sellerId: string, productId: string) =>
    api.get(`/chat/conversation?userId=${userId}&sellerId=${sellerId}&productId=${productId}`),
  sendMessage: (data: any) => api.post('/chat/message', data),
  getUserChats: (userId: string) => api.get(`/chat/user-chats/${userId}`),
  getSellerChats: (sellerId: string) => api.get(`/chat/seller-chats/${sellerId}`),
};

// ============ IMAGE UPLOAD ============
export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('image', file);
  const res = await axios.post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.url as string; // returns e.g. /uploads/filename.jpg
};

// ============ HEALTH CHECK ============
export const health = () => api.get('/health');

export default api;
