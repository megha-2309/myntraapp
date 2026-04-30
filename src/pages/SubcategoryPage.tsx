import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, Heart, ShoppingBag, ChevronRight, Loader2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import BottomNav from "@/components/layout/BottomNav";
import { cn } from "@/lib/utils";
import { admin } from "@/lib/api";

const SubcategoryPage = () => {
  const { category = "men" } = useParams<{ category: string }>();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await admin.getCategories();
        setCategories(res.data?.data || res.data || []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const matchedCategory = useMemo(() => {
    return categories.find(
      (c: any) => c.name?.toLowerCase() === category.toLowerCase()
    );
  }, [categories, category]);

  if (loading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Loading categories...</span>
        </div>
      </MobileLayout>
    );
  }

  if (error) {
    return (
      <MobileLayout>
        <div className="flex flex-col items-center justify-center h-screen px-4">
          <p className="text-destructive font-medium mb-2" data-testid="text-error">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium"
            data-testid="button-retry"
          >
            Retry
          </button>
        </div>
      </MobileLayout>
    );
  }

  if (!matchedCategory) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center h-screen">
          <p className="text-muted-foreground" data-testid="text-not-found">Category not found</p>
        </div>
      </MobileLayout>
    );
  }

  const subCategories = matchedCategory.subCategories || [];

  return (
    <MobileLayout>
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="flex items-center justify-between gap-1 p-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link to={`/category/${category}`} className="p-1" data-testid="link-back">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <h1 className="font-semibold text-lg text-foreground capitalize" data-testid="text-category-title">
              {matchedCategory.name} Categories
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2" data-testid="button-search">
              <Search className="w-5 h-5 text-foreground" />
            </button>
            <button className="p-2" data-testid="button-wishlist">
              <Heart className="w-5 h-5 text-foreground" />
            </button>
            <Link to="/cart" className="p-2" data-testid="link-cart">
              <ShoppingBag className="w-5 h-5 text-foreground" />
            </Link>
          </div>
        </div>
      </header>

      <div className="pb-24">
        {subCategories.length === 0 && (
          <div className="flex items-center justify-center py-16">
            <p className="text-muted-foreground" data-testid="text-no-subcategories">No subcategories available</p>
          </div>
        )}

        {subCategories.map((section: any, sectionIndex: number) => {
          const sectionId = section.name || `section-${sectionIndex}`;
          const microCategories = section.microCategories || [];

          return (
            <div key={sectionId} className="border-b border-border">
              <button
                onClick={() => setExpandedSection(expandedSection === sectionId ? null : sectionId)}
                className="w-full px-4 py-4 flex items-center justify-between"
                data-testid={`button-expand-${sectionIndex}`}
              >
                <h3 className="font-semibold text-primary">{section.name}</h3>
                <ChevronRight
                  className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform",
                    expandedSection === sectionId && "rotate-90"
                  )}
                />
              </button>

              {expandedSection === sectionId && microCategories.length > 0 && (
                <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                  {microCategories.map((micro: any, microIndex: number) => (
                    <Link
                      key={micro.name || microIndex}
                      to={`/category/${category}?filter=${encodeURIComponent(micro.name)}`}
                      className="p-3 bg-muted/30 rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between gap-1"
                      data-testid={`link-micro-${sectionIndex}-${microIndex}`}
                    >
                      <span>{micro.name}</span>
                      {micro.listingCount !== undefined && micro.listingCount > 0 && (
                        <span className="text-xs text-muted-foreground">({micro.listingCount})</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}

              {expandedSection === sectionId && microCategories.length === 0 && (
                <div className="px-4 pb-4">
                  <p className="text-sm text-muted-foreground">No items in this subcategory</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <BottomNav />
    </MobileLayout>
  );
};

export default SubcategoryPage;
