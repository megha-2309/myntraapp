import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { user as userApi } from "@/lib/api";

export type AdStatus = "pending" | "approved" | "rejected" | "expired";
export type AdType = "normal" | "featured" | "boosted" | "premium";

export interface ListingItem {
  id: string;
  _id: string;
  title: string;
  name: string;
  brand: string;
  image: string;
  images: string[];
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  subcategory?: string;
  mainCategory: "men" | "women" | "kids" | "home";
  sizes: string[];
  colors: string[];
  description: string;
  adType: AdType;
  isFeatured: boolean;
  isBoosted: boolean;
  isPremium: boolean;
  rating: number;
  reviews: number;
  stock: number;
  deliveryDays: number;
  material?: string;
  badge?: string;
  views: number;
  isNew: boolean;
}

interface ListingsContextType {
  products: ListingItem[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  getProductsByCategory: (category: string) => ListingItem[];
  getFeaturedProducts: () => ListingItem[];
  getBoostedProducts: () => ListingItem[];
  getPremiumProducts: () => ListingItem[];
}

const ListingsContext = createContext<ListingsContextType | undefined>(undefined);

const mapProduct = (p: any): ListingItem => ({
  id: p._id,
  _id: p._id,
  title: p.name,
  name: p.name,
  brand: p.brand || '',
  image: p.image || (p.images && p.images[0]) || '',
  images: p.images && p.images.length > 0 ? p.images : (p.image ? [p.image] : []),
  price: p.price,
  originalPrice: p.originalPrice,
  discount: p.discount,
  category: p.category || '',
  subcategory: p.subcategory || '',
  mainCategory: p.mainCategory || 'men',
  sizes: p.sizes || [],
  colors: p.colors || [],
  description: p.description || '',
  adType: p.adType || 'normal',
  isFeatured: p.isFeatured || false,
  isBoosted: p.isBoosted || false,
  isPremium: p.isPremium || false,
  rating: p.rating || 0,
  reviews: p.reviews || 0,
  stock: p.stock || 0,
  deliveryDays: p.deliveryDays || 3,
  material: p.material,
  badge: p.badge,
  views: p.reviews || 0,
  isNew: p.isNew || false,
});

export const ListingsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      let params = {};
      try {
        if (navigator.geolocation) {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
          });
          params = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
        }
      } catch (geoErr) {
        console.warn("Geolocation skipped or failed, fetching without location.", geoErr);
      }

      const response = await userApi.getProducts(params);
      const mapped = (response.data || []).map(mapProduct);
      setProducts(mapped);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const getProductsByCategory = useCallback((category: string) => {
    if (category === "all") return products;
    const lowerCat = category.toLowerCase();
    return products.filter(p => (p.mainCategory || '').toLowerCase() === lowerCat);
  }, [products]);

  const getFeaturedProducts = useCallback(() => {
    return products.filter(p => p.isFeatured || p.adType === 'featured');
  }, [products]);

  const getBoostedProducts = useCallback(() => {
    return products.filter(p => p.isBoosted || p.adType === 'boosted');
  }, [products]);

  const getPremiumProducts = useCallback(() => {
    return products.filter(p => p.isPremium || p.adType === 'premium');
  }, [products]);

  return (
    <ListingsContext.Provider
      value={{
        products,
        loading,
        error,
        refetch: fetchProducts,
        getProductsByCategory,
        getFeaturedProducts,
        getBoostedProducts,
        getPremiumProducts,
      }}
    >
      {children}
    </ListingsContext.Provider>
  );
};

export const useListings = () => {
  const context = useContext(ListingsContext);
  if (context === undefined) {
    throw new Error("useListings must be used within a ListingsProvider");
  }
  return context;
};
