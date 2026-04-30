import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import FilterChips from "@/components/products/FilterChips";
import ProductGrid from "@/components/products/ProductGrid";
import { user } from "@/lib/api";

const KidsListing = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await user.getProducts({ mainCategory: 'kids' });
        const data = response.data?.products || response.data || [];
        setProducts(data.map((p: any) => ({
          ...p,
          id: p._id || p.id,
          image: p.image || p.images?.[0] || '',
        })));
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <MobileLayout>
      <Header />
      <FilterChips />
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
      <BottomNav />
    </MobileLayout>
  );
};

export default KidsListing;
