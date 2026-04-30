import { useState, useEffect } from 'react';
import { admin } from '@/lib/api';

export interface AdminStats {
  totalListings: number;
  activePackages: number;
  totalUsers: number;
  totalRevenue: number;
  featuredAdsCount: number;
  bestSellerAdsCount: number;
  topRankCount: number;
}

export const useAdminData = () => {
  const [stats, setStats] = useState<AdminStats>({
    totalListings: 0,
    activePackages: 0,
    totalUsers: 0,
    totalRevenue: 0,
    featuredAdsCount: 0,
    bestSellerAdsCount: 0,
    topRankCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        setLoading(true);
        const [listingsRes, usersRes, packagesRes, adsRes] = await Promise.all([
          admin.getListings().catch(() => ({ data: [] })),
          admin.getUsers().catch(() => ({ data: [] })),
          admin.getPackages().catch(() => ({ data: [] })),
          admin.getAdvertisements().catch(() => ({ data: [] })),
        ]);

        const listings = listingsRes.data || [];
        const users = usersRes.data || [];
        const packages = packagesRes.data || [];
        const ads = adsRes.data || [];

        const featuredAds = ads.filter((ad: any) => ad.type === 'featured').length;
        const bestSellerAds = ads.filter((ad: any) => ad.type === 'bestseller').length;
        const topRankAds = ads.filter((ad: any) => ad.type === 'toprank').length;

        const totalRevenue = (ads as any[]).reduce((sum, ad) => sum + (ad.revenue || 0), 0);

        setStats({
          totalListings: listings.length,
          activePackages: packages.filter((p: any) => p.isEnabled).length,
          totalUsers: users.filter((u: any) => u.status === 'active').length,
          totalRevenue,
          featuredAdsCount: featuredAds,
          bestSellerAdsCount: bestSellerAds,
          topRankCount: topRankAds,
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching admin stats:', err);
        setError('Failed to load admin statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  return { stats, loading, error };
};

// Hook to fetch categories with subcategories
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await admin.getCategories().catch(() => ({ data: [] }));
        setCategories(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};

// Hook to fetch packages
export const usePackages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const response = await admin.getPackages().catch(() => ({ data: [] }));
        setPackages(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching packages:', err);
        setError('Failed to load packages');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return { packages, loading, error };
};

// Hook to fetch users/sellers
export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await admin.getUsers().catch(() => ({ data: [] }));
        setUsers(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
};

// Hook to fetch listings
export const useListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);
        const response = await admin.getListings().catch(() => ({ data: [] }));
        setListings(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching listings:', err);
        setError('Failed to load listings');
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  return { listings, loading, error };
};

// Hook to fetch orders
export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await admin.getOrders().catch(() => ({ data: [] }));
        setOrders(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return { orders, loading, error };
};
