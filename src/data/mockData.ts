import rainBoots from "@/assets/products/rain-boots.jpg";
import knitSweater from "@/assets/products/knit-sweater.jpg";
import denimSet from "@/assets/products/denim-set.jpg";
import backpack from "@/assets/products/backpack.jpg";
import sneakers from "@/assets/products/sneakers.jpg";
import summerDress from "@/assets/products/summer-dress.jpg";
import kidModel from "@/assets/products/kid-model.jpg";
import stripedTee from "@/assets/products/striped-tee.jpg";

export interface Product {
  id: string;
  name: string;
  category: string;
  mainCategory: "men" | "women" | "kids" | "home";
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  discount?: number;
  isNew?: boolean;
  isFavorite?: boolean;
}

// Helper to format price in INR
export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Rainbow Rain Boots",
    category: "Footwear",
    mainCategory: "kids",
    price: 2699,
    image: rainBoots,
    badge: "LOCAL DELIVERY",
    isNew: false,
  },
  {
    id: "2",
    name: "Cozy Knit Sweater",
    category: "Winter Collection",
    mainCategory: "kids",
    price: 2299,
    image: knitSweater,
    discount: 20,
  },
  {
    id: "3",
    name: "Playful Denim Set",
    category: "Everyday Wear",
    mainCategory: "kids",
    price: 2499,
    image: denimSet,
    isNew: true,
  },
  {
    id: "4",
    name: "Star Galaxy Pack",
    category: "Accessories",
    mainCategory: "kids",
    price: 3799,
    image: backpack,
    badge: "LOCAL DELIVERY",
    isNew: false,
  },
  {
    id: "5",
    name: "Zoom Sneakers",
    category: "Footwear",
    mainCategory: "kids",
    price: 3499,
    image: sneakers,
  },
  {
    id: "6",
    name: "Floral Summer Dress",
    category: "Summer",
    mainCategory: "kids",
    price: 1799,
    originalPrice: 2899,
    image: summerDress,
    discount: 15,
  },
  {
    id: "7",
    name: "Sunny Day Romper",
    category: "Summer Collection",
    mainCategory: "kids",
    price: 2899,
    originalPrice: 3799,
    image: kidModel,
    isNew: true,
  },
  {
    id: "8",
    name: "Striped Cotton Tee",
    category: "Basics",
    mainCategory: "kids",
    price: 1499,
    image: stripedTee,
  },
];

// Men's products
export const menProducts: Product[] = [
  {
    id: "m1",
    name: "Classic Polo T-Shirt",
    category: "T-Shirts",
    mainCategory: "men",
    price: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    isNew: true,
  },
  {
    id: "m2",
    name: "Slim Fit Formal Shirt",
    category: "Formal Shirts",
    mainCategory: "men",
    price: 2499,
    originalPrice: 3199,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
    discount: 20,
  },
  {
    id: "m3",
    name: "Blue Denim Jeans",
    category: "Jeans",
    mainCategory: "men",
    price: 2999,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
  },
  {
    id: "m4",
    name: "Cotton Kurta Set",
    category: "Ethnic Wear",
    mainCategory: "men",
    price: 3499,
    image: "https://images.unsplash.com/photo-1599662875272-64de8fd87506?w=400&h=500&fit=crop",
    badge: "TRENDING",
  },
  {
    id: "m5",
    name: "Running Sports Shoes",
    category: "Sports Shoes",
    mainCategory: "men",
    price: 4999,
    originalPrice: 6499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    discount: 25,
  },
  {
    id: "m6",
    name: "Leather Belt",
    category: "Accessories",
    mainCategory: "men",
    price: 899,
    image: "https://images.unsplash.com/photo-1585856331429-a2d467e5a6f9?w=400&h=500&fit=crop",
  },
];

// Women's products
export const womenProducts: Product[] = [
  {
    id: "w1",
    name: "Floral Maxi Dress",
    category: "Dresses",
    mainCategory: "women",
    price: 2799,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    isNew: true,
  },
  {
    id: "w2",
    name: "Designer Saree",
    category: "Sarees",
    mainCategory: "women",
    price: 5999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
    discount: 25,
    badge: "BESTSELLER",
  },
  {
    id: "w3",
    name: "Printed Kurti",
    category: "Kurtis",
    mainCategory: "women",
    price: 1499,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop",
  },
  {
    id: "w4",
    name: "High Waist Jeans",
    category: "Jeans",
    mainCategory: "women",
    price: 2299,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
  },
  {
    id: "w5",
    name: "Casual Top",
    category: "Tops",
    mainCategory: "women",
    price: 999,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop",
    discount: 30,
  },
  {
    id: "w6",
    name: "Ethnic Lehenga Set",
    category: "Ethnic Wear",
    mainCategory: "women",
    price: 8999,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop",
    badge: "WEDDING COLLECTION",
  },
];

// Home products
export const homeProducts: Product[] = [
  {
    id: "h1",
    name: "Cotton Bedsheet Set",
    category: "Bedding",
    mainCategory: "home",
    price: 1999,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=500&fit=crop",
    isNew: true,
  },
  {
    id: "h2",
    name: "Decorative Cushion Covers",
    category: "Furnishing",
    mainCategory: "home",
    price: 799,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=500&fit=crop",
    discount: 30,
  },
  {
    id: "h3",
    name: "Wall Art Canvas",
    category: "Decor",
    mainCategory: "home",
    price: 2499,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&h=500&fit=crop",
  },
  {
    id: "h4",
    name: "Premium Bath Towel Set",
    category: "Bath",
    mainCategory: "home",
    price: 1499,
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=500&fit=crop",
    badge: "BESTSELLER",
  },
];

// Get all products by category
export const getProductsByCategory = (category: string): Product[] => {
  const allProducts = [...products, ...menProducts, ...womenProducts, ...homeProducts];
  if (category === "all") return allProducts;
  return allProducts.filter(p => p.mainCategory === category);
};

export interface Order {
  id: string;
  productName: string;
  customerName: string;
  date: string;
  amount: number;
  status: "pending" | "shipped" | "delivered";
}

export const recentOrders: Order[] = [
  {
    id: "ORD-001",
    productName: "Rainbow Rain Boots",
    customerName: "Priya M.",
    date: "2 hours ago",
    amount: 2699,
    status: "pending",
  },
  {
    id: "ORD-002",
    productName: "Cozy Knit Sweater",
    customerName: "Rahul D.",
    date: "5 hours ago",
    amount: 2299,
    status: "shipped",
  },
  {
    id: "ORD-003",
    productName: "Star Galaxy Pack",
    customerName: "Sneha R.",
    date: "1 day ago",
    amount: 3799,
    status: "delivered",
  },
  {
    id: "ORD-004",
    productName: "Playful Denim Set",
    customerName: "Amit K.",
    date: "2 days ago",
    amount: 2499,
    status: "delivered",
  },
];

export interface DashboardStats {
  totalSales: number;
  ordersToday: number;
  activeListings: number;
  views: number;
}

export const dashboardStats: DashboardStats = {
  totalSales: 247850,
  ordersToday: 12,
  activeListings: 24,
  views: 1523,
};

export const salesData = [
  { name: "Mon", sales: 42000 },
  { name: "Tue", sales: 38000 },
  { name: "Wed", sales: 52000 },
  { name: "Thu", sales: 68000 },
  { name: "Fri", sales: 59000 },
  { name: "Sat", sales: 72000 },
  { name: "Sun", sales: 45000 },
];

export interface Package {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export const sellerPackages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    price: 799,
    period: "month",
    features: [
      "Up to 50 active listings",
      "Standard visibility in search",
      "Basic analytics dashboard",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 1999,
    period: "month",
    features: [
      "Up to 200 active listings",
      "Priority search ranking",
      "Advanced analytics & reports",
      "Featured seller badge",
    ],
    isPopular: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 3999,
    period: "month",
    features: [
      "Unlimited active listings",
      "Top search priority",
      "Premium analytics suite",
      "Verified seller badge",
      "Dedicated support",
    ],
  },
];
