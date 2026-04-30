import { useState, useEffect } from 'react';
import { user } from '@/lib/api';

// Hook to fetch products
export const useProducts = (params?: any) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await user.getProducts(params).catch(() => ({ data: [] }));
        setProducts(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};

// Hook to fetch user cart
export const useCart = (userId: string) => {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchCart = async () => {
      try {
        setLoading(true);
        const response = await user.getCart(userId).catch(() => ({ data: null }));
        setCart(response.data || { items: [], totalItems: 0, totalPrice: 0 });
        setError(null);
      } catch (err) {
        console.error('Error fetching cart:', err);
        setError('Failed to load cart');
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [userId]);

  const addToCart = async (productId: string, quantity: number) => {
    try {
      const response = await user.addToCart(userId, { productId, quantity });
      setCart(response.data);
      return response.data;
    } catch (err) {
      console.error('Error adding to cart:', err);
      throw err;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      const response = await user.removeFromCart(userId, itemId);
      setCart(response.data);
      return response.data;
    } catch (err) {
      console.error('Error removing from cart:', err);
      throw err;
    }
  };

  const updateCartItem = async (itemId: string, quantity: number) => {
    try {
      const response = await user.updateCart(userId, itemId, { quantity });
      setCart(response.data);
      return response.data;
    } catch (err) {
      console.error('Error updating cart:', err);
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      const response = await user.clearCart(userId);
      setCart(response.data);
      return response.data;
    } catch (err) {
      console.error('Error clearing cart:', err);
      throw err;
    }
  };

  return { cart, loading, error, addToCart, removeFromCart, updateCartItem, clearCart };
};

// Hook to fetch user orders
export const useUserOrders = (userId: string) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await user.getUserOrders(userId).catch(() => ({ data: [] }));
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
  }, [userId]);

  return { orders, loading, error };
};

// Hook to fetch user profile
export const useUserProfile = (userId: string) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await user.getProfile(userId).catch(() => ({ data: null }));
        setProfile(response.data || null);
        setError(null);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const updateProfile = async (data: any) => {
    try {
      const response = await user.updateProfile(userId, data);
      setProfile(response.data);
      return response.data;
    } catch (err) {
      console.error('Error updating profile:', err);
      throw err;
    }
  };

  return { profile, loading, error, updateProfile };
};
