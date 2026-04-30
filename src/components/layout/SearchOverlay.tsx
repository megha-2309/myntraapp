import { useState, useMemo, useEffect } from "react";
import { Search, X, TrendingUp, Clock, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { user as userApi } from "@/lib/api";

interface Product {
  id: string;
  _id?: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

interface SearchOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const trendingSearches = [
  "Kurta Sets",
  "Sports Shoes",
  "Dresses",
  "Jeans",
  "T-Shirts",
  "Sarees",
];

const defaultCategories = [
  { id: "men", name: "Men", sections: ["Topwear", "Bottomwear", "Footwear", "Accessories"] },
  { id: "women", name: "Women", sections: ["Western Wear", "Ethnic Wear", "Footwear", "Accessories"] },
  { id: "kids", name: "Kids", sections: ["Boys", "Girls", "Footwear", "Accessories"] },
  { id: "home", name: "Home", sections: ["Decor", "Kitchen", "Bedding", "Bath"] },
];

const SearchOverlay = ({ open, onOpenChange }: SearchOverlayProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (query: string) => {
    if (!query.trim()) return;
    onOpenChange(false);
    navigate(`/category/search?q=${encodeURIComponent(query)}`);
  };

  useEffect(() => {
    if (open && allProducts.length === 0) {
      setLoading(true);
      userApi.getProducts()
        .then((res) => {
          const products = res.data?.products || res.data || [];
          setAllProducts(products.map((p: any) => ({
            id: p._id || p.id,
            name: p.name,
            image: p.image || p.images?.[0] || '',
            price: p.price,
            category: p.category || '',
          })));
        })
        .catch(() => { })
        .finally(() => setLoading(false));
    }
  }, [open]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;

    const query = searchQuery.toLowerCase();
    const results: {
      categories: { name: string; id: string }[];
      products: Product[];
    } = {
      categories: [],
      products: [],
    };

    defaultCategories.forEach((cat) => {
      if (cat.name.toLowerCase().includes(query)) {
        results.categories.push({ name: cat.name, id: cat.id });
      }
    });

    results.products = allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
      .slice(0, 6);

    return results;
  }, [searchQuery, allProducts]);

  const hasResults =
    searchResults &&
    (searchResults.categories.length > 0 ||
      searchResults.products.length > 0);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="top" className="h-full p-0">
        <div className="sticky top-0 bg-background z-10 p-4 border-b border-border">
          <div className="relative flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit(searchQuery)}
                autoFocus
                className="w-full pl-10 pr-4 py-3 bg-muted/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="text-sm font-medium text-primary"
            >
              Cancel
            </button>
          </div>
        </div>

        <ScrollArea className="h-[calc(100vh-80px)]">
          <div className="p-4">
            {searchQuery && hasResults && (
              <div className="space-y-6">
                {searchResults.categories.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-3">
                      Categories
                    </h3>
                    <div className="space-y-2">
                      {searchResults.categories.map((cat, i) => (
                        <Link
                          key={i}
                          to={`/category/${cat.id}`}
                          onClick={() => onOpenChange(false)}
                          className="flex items-center justify-between p-3 bg-card rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <span className="font-medium">{cat.name}</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.products.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-3">
                      Products
                    </h3>
                    <div className="space-y-2">
                      {searchResults.products.map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.id}`}
                          onClick={() => onOpenChange(false)}
                          className="flex items-center gap-3 p-2 bg-card rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {product.category}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-primary">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        </Link>
                      ))}
                    </div>

                    <button
                      onClick={() => handleSearchSubmit(searchQuery)}
                      className="w-full mt-4 py-2 border border-border rounded-lg text-sm font-medium text-primary hover:bg-muted/50 transition-colors"
                    >
                      See all results for "{searchQuery}"
                    </button>
                  </div>
                )}
              </div>
            )}

            {searchQuery && !hasResults && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
              </div>
            )}

            {!searchQuery && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Trending Searches
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trendingSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setSearchQuery(term);
                          handleSearchSubmit(term);
                        }}
                        className="px-4 py-2 bg-card rounded-full text-sm font-medium hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {defaultCategories.map((cat) => (
                  <div key={cat.id}>
                    <h3 className={cn(
                      "text-sm font-bold mb-3",
                      cat.id === "men" && "text-primary",
                      cat.id === "women" && "text-pink-500",
                      cat.id === "kids" && "text-orange-500",
                      cat.id === "home" && "text-amber-600"
                    )}>
                      {cat.name}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.sections.map((section) => (
                        <Link
                          key={section}
                          to={`/category/${cat.id}`}
                          onClick={() => onOpenChange(false)}
                          className="px-3 py-1.5 bg-muted/50 rounded-full text-xs font-medium hover:bg-muted transition-colors"
                        >
                          {section}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default SearchOverlay;
