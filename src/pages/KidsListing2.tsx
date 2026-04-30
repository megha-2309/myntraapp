import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import FilterChips from "@/components/products/FilterChips";
import ProductCard from "@/components/products/ProductCard";
import { user } from "@/lib/api";

const KidsListing2 = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await user.getProducts({ mainCategory: 'kids' });
        setProducts(response.data?.products || response.data || []);
      } catch (err) {
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const shuffledProducts = [...products].reverse();

  return (
    <MobileLayout>
      <Header showSearch={false} />
      <FilterChips />
      
      <div className="px-4 mb-4">
        <div className="bg-card rounded-2xl p-4 shadow-card gradient-header">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Today's Picks
          </p>
          <h2 className="text-lg font-bold text-foreground mb-1">
            "Style starts young."
          </h2>
          <p className="text-sm text-muted-foreground">
            Curated collection for your little ones
          </p>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <div className="mx-4 bg-destructive/10 text-destructive rounded-xl p-4 text-center text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 gap-4 px-4 pb-24">
          {shuffledProducts.map((product: any, index: number) => (
            <div
              key={product.id || product._id || index}
              style={{ animationDelay: `${index * 50}ms` }}
              className="animate-slide-up"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
      
      <BottomNav />
    </MobileLayout>
  );
};

export default KidsListing2;
