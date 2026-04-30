// User Ads and Listings Data

export type AdStatus = "pending" | "approved" | "rejected" | "expired";
export type AdType = "normal" | "featured" | "boosted" | "premium";

export interface UserAd {
  id: string;
  userId: string;
  itemName: string;
  category: string;
  subcategory: string;
  microCategory?: string;
  images: string[];
  price: number;
  size?: string;
  color?: string;
  description: string;
  packageId: string;
  packageName: string;
  adType: AdType;
  status: AdStatus;
  createdAt: string;
  expiresAt: string;
  views: number;
  clicks: number;
  adminNotes?: string;
}

export interface AdPackage {
  id: string;
  name: string;
  price: number;
  validityDays: number;
  listingLimit: number;
  features: string[];
  adType: AdType;
  visibility: "normal" | "high" | "top";
  isPopular?: boolean;
  badge?: string;
}

export interface UserPackagePurchase {
  id: string;
  userId: string;
  packageId: string;
  packageName: string;
  price: number;
  purchasedAt: string;
  expiresAt: string;
  listingsUsed: number;
  listingLimit: number;
  status: "active" | "expired" | "cancelled";
}

export interface UserOrder {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  orderedAt: string;
  deliveryAddress: string;
}

// Ad Packages available for purchase
export const adPackages: AdPackage[] = [
  {
    id: "pkg-normal",
    name: "Normal Listing",
    price: 299,
    validityDays: 30,
    listingLimit: 1,
    features: [
      "Basic listing visibility",
      "Shown in category pages",
      "30 days validity",
    ],
    adType: "normal",
    visibility: "normal",
  },
  {
    id: "pkg-featured",
    name: "Featured Ad",
    price: 799,
    validityDays: 30,
    listingLimit: 3,
    features: [
      "Featured badge on listing",
      "Shown in Featured section",
      "Higher visibility in search",
      "30 days validity",
    ],
    adType: "featured",
    visibility: "high",
    badge: "FEATURED",
  },
  {
    id: "pkg-boosted",
    name: "Boosted Ad",
    price: 1499,
    validityDays: 45,
    listingLimit: 5,
    features: [
      "Boosted badge on listing",
      "Priority in category pages",
      "Shown in Best Sellers section",
      "45 days validity",
      "Performance analytics",
    ],
    adType: "boosted",
    visibility: "high",
    isPopular: true,
    badge: "BOOSTED",
  },
  {
    id: "pkg-premium",
    name: "Premium Listing",
    price: 2999,
    validityDays: 60,
    listingLimit: 10,
    features: [
      "Premium badge on listing",
      "Top position in all pages",
      "Homepage placement",
      "60 days validity",
      "Detailed analytics",
      "Priority support",
    ],
    adType: "premium",
    visibility: "top",
    badge: "PREMIUM",
  },
];

// Mock user ads
export const userAds: UserAd[] = [
  {
    id: "ad-001",
    userId: "user-001",
    itemName: "Designer Cotton Shirt",
    category: "Men",
    subcategory: "Shirts",
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400"],
    price: 1299,
    size: "M, L, XL",
    color: "Blue, White",
    description: "Premium quality cotton shirt for casual and formal occasions.",
    packageId: "pkg-featured",
    packageName: "Featured Ad",
    adType: "featured",
    status: "approved",
    createdAt: "2026-01-28",
    expiresAt: "2026-02-28",
    views: 245,
    clicks: 32,
  },
  {
    id: "ad-002",
    userId: "user-001",
    itemName: "Women's Party Dress",
    category: "Women",
    subcategory: "Dresses",
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
    price: 2499,
    size: "S, M, L",
    color: "Red",
    description: "Elegant party dress perfect for special occasions.",
    packageId: "pkg-premium",
    packageName: "Premium Listing",
    adType: "premium",
    status: "pending",
    createdAt: "2026-02-01",
    expiresAt: "2026-04-01",
    views: 0,
    clicks: 0,
  },
  {
    id: "ad-003",
    userId: "user-001",
    itemName: "Kids Winter Jacket",
    category: "Kids",
    subcategory: "Outerwear",
    images: ["https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400"],
    price: 1899,
    size: "4-6 years",
    color: "Navy Blue",
    description: "Warm and cozy winter jacket for kids.",
    packageId: "pkg-normal",
    packageName: "Normal Listing",
    adType: "normal",
    status: "rejected",
    createdAt: "2026-01-20",
    expiresAt: "2026-02-20",
    views: 0,
    clicks: 0,
    adminNotes: "Image quality too low. Please upload higher resolution images.",
  },
];

// Mock user package purchases
export const userPackagePurchases: UserPackagePurchase[] = [
  {
    id: "purchase-001",
    userId: "user-001",
    packageId: "pkg-featured",
    packageName: "Featured Ad",
    price: 799,
    purchasedAt: "2026-01-28",
    expiresAt: "2026-02-28",
    listingsUsed: 1,
    listingLimit: 3,
    status: "active",
  },
  {
    id: "purchase-002",
    userId: "user-001",
    packageId: "pkg-premium",
    packageName: "Premium Listing",
    price: 2999,
    purchasedAt: "2026-02-01",
    expiresAt: "2026-04-01",
    listingsUsed: 1,
    listingLimit: 10,
    status: "active",
  },
];

// Mock user orders
export const userOrders: UserOrder[] = [
  {
    id: "order-001",
    userId: "user-001",
    productId: "m1",
    productName: "Classic Polo T-Shirt",
    productImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    quantity: 2,
    price: 1299,
    totalAmount: 2598,
    status: "delivered",
    orderedAt: "2026-01-25",
    deliveryAddress: "123 Main Street, Mumbai",
  },
  {
    id: "order-002",
    userId: "user-001",
    productId: "w2",
    productName: "Designer Saree",
    productImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
    quantity: 1,
    price: 5999,
    totalAmount: 5999,
    status: "shipped",
    orderedAt: "2026-01-30",
    deliveryAddress: "123 Main Street, Mumbai",
  },
];

// Get all products (combining user ads with status approved)
export const getApprovedAds = (): UserAd[] => {
  return userAds.filter(ad => ad.status === "approved");
};

// Get ads by status
export const getAdsByStatus = (status: AdStatus): UserAd[] => {
  return userAds.filter(ad => ad.status === status);
};

// Get user's ads
export const getUserAds = (userId: string): UserAd[] => {
  return userAds.filter(ad => ad.userId === userId);
};

// Get user's packages
export const getUserPackages = (userId: string): UserPackagePurchase[] => {
  return userPackagePurchases.filter(p => p.userId === userId);
};

// Get user's orders
export const getUserOrders = (userId: string): UserOrder[] => {
  return userOrders.filter(o => o.userId === userId);
};
