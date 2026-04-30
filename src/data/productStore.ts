// Product Store - Syncs frontend products with admin-approved listings
// Only shows products that are approved by admin

import { userAds, UserAd, AdType } from "./userAdsData";

export interface ProductVariant {
  size?: string;
  color?: string;
  stock?: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  microCategory?: string;
  mainCategory: "men" | "women" | "kids" | "home" | "beauty" | "gadgets";
  price: number;
  originalPrice?: number;
  images: string[];
  badge?: string;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isBoosted?: boolean;
  isPremium?: boolean;
  adType: AdType;
  sizes: string[];
  colors: string[];
  description: string;
  rating?: number;
  reviews?: number;
  deliveryDays?: number;
}

// Available sizes in the system
export const availableSizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "Free Size"];

// Available colors in the system
export const availableColors = [
  { id: "red", name: "Red", hex: "#EF4444" },
  { id: "blue", name: "Blue", hex: "#3B82F6" },
  { id: "green", name: "Green", hex: "#22C55E" },
  { id: "yellow", name: "Yellow", hex: "#EAB308" },
  { id: "pink", name: "Pink", hex: "#EC4899" },
  { id: "purple", name: "Purple", hex: "#A855F7" },
  { id: "orange", name: "Orange", hex: "#F97316" },
  { id: "black", name: "Black", hex: "#1F2937" },
  { id: "white", name: "White", hex: "#F9FAFB" },
  { id: "navy", name: "Navy Blue", hex: "#1E3A8A" },
  { id: "grey", name: "Grey", hex: "#6B7280" },
  { id: "beige", name: "Beige", hex: "#D4A574" },
  { id: "brown", name: "Brown", hex: "#92400E" },
  { id: "maroon", name: "Maroon", hex: "#7F1D1D" },
  { id: "teal", name: "Teal", hex: "#14B8A6" },
];

// Mock admin-approved products with full details
const adminProducts: Product[] = [
  {
    id: "prod-001",
    name: "Designer Cotton Shirt",
    brand: "MYNTRA CLOTHING",
    category: "Men",
    subcategory: "Topwear",
    microCategory: "Formal Shirts",
    mainCategory: "men",
    price: 1299,
    originalPrice: 1999,
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop"],
    badge: "FEATURED",
    discount: 35,
    adType: "featured",
    isFeatured: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "White", "Grey"],
    description: "Premium quality cotton shirt for casual and formal occasions.",
    rating: 4.5,
    reviews: 245,
    deliveryDays: 3,
  },
  {
    id: "prod-002",
    name: "Women's Party Dress",
    brand: "SALE MANTRA",
    category: "Women",
    subcategory: "Western Wear",
    microCategory: "Dresses",
    mainCategory: "women",
    price: 2499,
    originalPrice: 3999,
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop"],
    badge: "PREMIUM",
    discount: 38,
    adType: "premium",
    isPremium: true,
    sizes: ["S", "M", "L"],
    colors: ["Red", "Black", "Pink"],
    description: "Elegant party dress perfect for special occasions.",
    rating: 4.7,
    reviews: 189,
    deliveryDays: 4,
  },
  {
    id: "prod-003",
    name: "Classic Polo T-Shirt",
    brand: "RARE ONES",
    category: "Men",
    subcategory: "Topwear",
    microCategory: "T-Shirts",
    mainCategory: "men",
    price: 899,
    originalPrice: 1499,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop"],
    discount: 40,
    adType: "boosted",
    isBoosted: true,
    badge: "BOOSTED",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["White", "Navy Blue", "Black", "Grey"],
    description: "Comfortable polo t-shirt for everyday wear.",
    rating: 4.3,
    reviews: 528,
    deliveryDays: 2,
  },
  {
    id: "prod-004",
    name: "Blue Denim Jeans",
    brand: "JACK & JONES",
    category: "Men",
    subcategory: "Bottomwear",
    microCategory: "Jeans",
    mainCategory: "men",
    price: 2999,
    originalPrice: 3999,
    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop"],
    discount: 25,
    adType: "normal",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Blue", "Black", "Grey"],
    description: "Classic fit denim jeans with premium quality fabric.",
    rating: 4.4,
    reviews: 312,
    deliveryDays: 3,
  },
  {
    id: "prod-005",
    name: "Printed Kurti",
    brand: "BIBA",
    category: "Women",
    subcategory: "Indian Wear",
    microCategory: "Kurtis",
    mainCategory: "women",
    price: 1499,
    originalPrice: 2299,
    images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop"],
    discount: 35,
    adType: "featured",
    isFeatured: true,
    badge: "FEATURED",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Pink", "Yellow", "Green", "Orange"],
    description: "Beautiful printed kurti for casual and festive wear.",
    rating: 4.6,
    reviews: 156,
    deliveryDays: 4,
  },
  {
    id: "prod-006",
    name: "Designer Saree",
    brand: "SAREE PALACE",
    category: "Women",
    subcategory: "Indian Wear",
    microCategory: "Sarees",
    mainCategory: "women",
    price: 5999,
    originalPrice: 7999,
    images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop"],
    badge: "BESTSELLER",
    discount: 25,
    adType: "premium",
    isPremium: true,
    sizes: ["Free Size"],
    colors: ["Red", "Maroon", "Green", "Pink"],
    description: "Exquisite designer saree for weddings and occasions.",
    rating: 4.8,
    reviews: 89,
    deliveryDays: 5,
  },
  {
    id: "prod-007",
    name: "Kids Party Dress",
    brand: "LITTLE ONES",
    category: "Kids",
    subcategory: "Girls Clothing",
    microCategory: "Dresses",
    mainCategory: "kids",
    price: 1299,
    originalPrice: 1999,
    images: ["https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150&h=150&fit=crop"],
    discount: 35,
    adType: "featured",
    isFeatured: true,
    badge: "FEATURED",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Pink", "Purple", "White"],
    description: "Adorable party dress for little princesses.",
    rating: 4.5,
    reviews: 78,
    deliveryDays: 3,
  },
  {
    id: "prod-008",
    name: "Boys Cotton T-Shirt",
    brand: "RARE ONES",
    category: "Kids",
    subcategory: "Boys Clothing",
    microCategory: "T-Shirts",
    mainCategory: "kids",
    price: 649,
    originalPrice: 1299,
    images: ["https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&h=500&fit=crop"],
    badge: "50% OFF",
    discount: 50,
    adType: "boosted",
    isBoosted: true,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue", "Red", "Green", "Yellow"],
    description: "Comfortable printed cotton t-shirt for boys.",
    rating: 4.5,
    reviews: 11,
    deliveryDays: 2,
  },
  {
    id: "prod-009",
    name: "Running Sports Shoes",
    brand: "NIKE",
    category: "Men",
    subcategory: "Footwear",
    microCategory: "Sports Shoes",
    mainCategory: "men",
    price: 4999,
    originalPrice: 6499,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop"],
    discount: 25,
    adType: "premium",
    isPremium: true,
    badge: "PREMIUM",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Red", "Black", "White"],
    description: "High-performance running shoes for athletes.",
    rating: 4.7,
    reviews: 423,
    deliveryDays: 4,
  },
  {
    id: "prod-010",
    name: "Women's Casual Top",
    brand: "ZARA",
    category: "Women",
    subcategory: "Western Wear",
    microCategory: "Tops",
    mainCategory: "women",
    price: 999,
    originalPrice: 1499,
    images: ["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop"],
    discount: 30,
    adType: "normal",
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Black", "Beige", "Pink"],
    description: "Stylish casual top for everyday wear.",
    rating: 4.2,
    reviews: 156,
    deliveryDays: 3,
  },
  {
    id: "prod-011",
    name: "Kurta Set",
    brand: "SALE MANTRA",
    category: "Women",
    subcategory: "Indian Wear",
    microCategory: "Kurtas & Suits",
    mainCategory: "women",
    price: 975,
    originalPrice: 2599,
    images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop"],
    badge: "fwd",
    discount: 63,
    adType: "featured",
    isFeatured: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Pink", "Green"],
    description: "Beautiful kurta set perfect for casual occasions.",
    rating: 4.4,
    reviews: 89,
    deliveryDays: 5,
  },
  {
    id: "prod-012",
    name: "Printed Suit Set",
    brand: "SALE MANTRA",
    category: "Women",
    subcategory: "Indian Wear",
    microCategory: "Kurtas & Suits",
    mainCategory: "women",
    price: 1196,
    originalPrice: 2599,
    images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop"],
    badge: "Just Launched",
    discount: 54,
    adType: "normal",
    isNew: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Orange", "Pink", "Yellow"],
    description: "Elegant printed suit set for festive occasions.",
    rating: 4.3,
    reviews: 45,
    deliveryDays: 4,
  },
];

// Convert user ads to products (only approved ones)
const convertUserAdsToProducts = (): Product[] => {
  return userAds
    .filter(ad => ad.status === "approved")
    .map(ad => ({
      id: `user-${ad.id}`,
      name: ad.itemName,
      brand: "USER SELLER",
      category: ad.category,
      subcategory: ad.subcategory,
      microCategory: ad.microCategory,
      mainCategory: ad.category.toLowerCase() as Product["mainCategory"],
      price: ad.price,
      images: ad.images,
      badge: ad.adType === "featured" ? "FEATURED" : 
             ad.adType === "boosted" ? "BOOSTED" : 
             ad.adType === "premium" ? "PREMIUM" : undefined,
      adType: ad.adType,
      isFeatured: ad.adType === "featured",
      isBoosted: ad.adType === "boosted",
      isPremium: ad.adType === "premium",
      sizes: ad.size?.split(",").map(s => s.trim()) || ["Free Size"],
      colors: ad.color?.split(",").map(c => c.trim()) || ["Multi"],
      description: ad.description,
      rating: Math.random() * 2 + 3, // Random rating 3-5
      reviews: ad.views,
      deliveryDays: Math.floor(Math.random() * 3) + 2,
    }));
};

// Get all approved products (admin + user ads)
export const getAllApprovedProducts = (): Product[] => {
  return [...adminProducts, ...convertUserAdsToProducts()];
};

// Get products by main category
export const getProductsByMainCategory = (mainCategory: string): Product[] => {
  const allProducts = getAllApprovedProducts();
  if (mainCategory === "all") return allProducts;
  return allProducts.filter(p => p.mainCategory === mainCategory);
};

// Get products by subcategory
export const getProductsBySubcategory = (subcategory: string): Product[] => {
  return getAllApprovedProducts().filter(p => 
    p.subcategory.toLowerCase() === subcategory.toLowerCase()
  );
};

// Get featured products
export const getFeaturedProducts = (): Product[] => {
  return getAllApprovedProducts().filter(p => p.isFeatured);
};

// Get boosted products (best sellers)
export const getBoostedProducts = (): Product[] => {
  return getAllApprovedProducts().filter(p => p.isBoosted);
};

// Get premium products (top rank)
export const getPremiumProducts = (): Product[] => {
  return getAllApprovedProducts().filter(p => p.isPremium);
};

// Get unique sizes from products
export const getAvailableSizesFromProducts = (products: Product[]): string[] => {
  const sizes = new Set<string>();
  products.forEach(p => p.sizes.forEach(s => sizes.add(s)));
  return Array.from(sizes);
};

// Get unique colors from products
export const getAvailableColorsFromProducts = (products: Product[]): string[] => {
  const colors = new Set<string>();
  products.forEach(p => p.colors.forEach(c => colors.add(c)));
  return Array.from(colors);
};

// Filter products by size and color
export const filterProducts = (
  products: Product[],
  filters: {
    sizes?: string[];
    colors?: string[];
    priceRange?: { min: number; max: number };
    sortBy?: "price-low" | "price-high" | "newest" | "popular";
  }
): Product[] => {
  let filtered = [...products];

  // Filter by sizes
  if (filters.sizes && filters.sizes.length > 0) {
    filtered = filtered.filter(p => 
      p.sizes.some(size => filters.sizes!.includes(size))
    );
  }

  // Filter by colors
  if (filters.colors && filters.colors.length > 0) {
    filtered = filtered.filter(p => 
      p.colors.some(color => 
        filters.colors!.some(fc => 
          color.toLowerCase().includes(fc.toLowerCase()) ||
          fc.toLowerCase().includes(color.toLowerCase())
        )
      )
    );
  }

  // Filter by price range
  if (filters.priceRange) {
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange!.min && p.price <= filters.priceRange!.max
    );
  }

  // Sort products
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "popular":
        filtered.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
    }
  }

  return filtered;
};

// Get product by ID
export const getProductById = (id: string): Product | undefined => {
  return getAllApprovedProducts().find(p => p.id === id);
};

// Format price in INR
export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};
