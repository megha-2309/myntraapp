import { useState, useEffect, useMemo } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { Search, Bell, Heart, ShoppingBag, ChevronDown, Star, ArrowLeft, Menu, Loader2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import BottomNav from "@/components/layout/BottomNav";
import MegaMenu from "@/components/layout/MegaMenu";
import SearchOverlay from "@/components/layout/SearchOverlay";
import ProductFilters from "@/components/products/ProductFilters";
import { cn } from "@/lib/utils";
import { admin, user } from "@/lib/api";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "sonner";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

const CategoryPage = () => {
  const { category = "men" } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const { totalItems, addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await admin.getCategories();
        setCategories(res.data?.data || res.data || []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Failed to load categories");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        const searchQueryParam = searchParams.get('q');
        let params: any = {};

        if (category === "search" && searchQueryParam) {
          params.search = searchQueryParam;
        } else if (category !== "search") {
          params.mainCategory = category;
        }

        const res = await user.getProducts(params);
        setProducts(res.data?.data || res.data || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products");
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, [category, searchParams]);

  const matchedCategory = useMemo(() => {
    if (category === "search") {
      return { name: `Search Results for "${searchParams.get('q')}"`, subCategories: [] };
    }
    return categories.find(
      (c: any) => c.name?.toLowerCase() === category.toLowerCase()
    );
  }, [categories, category, searchParams]);

  const subCategories = matchedCategory?.subCategories || [];

  const filteredProducts = useMemo(() => {
    let result = products;
    if (searchQuery) {
      result = result.filter(
        (p: any) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedSizes.length > 0) {
      result = result.filter((p: any) =>
        p.sizes?.some((s: string) => selectedSizes.includes(s))
      );
    }
    if (selectedColors.length > 0) {
      result = result.filter((p: any) =>
        p.colors?.some((c: string) => selectedColors.includes(c))
      );
    }
    return result;
  }, [products, searchQuery, selectedSizes, selectedColors]);

  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    products.forEach((p: any) => p.sizes?.forEach((s: string) => sizes.add(s)));
    return Array.from(sizes);
  }, [products]);

  const availableColors = useMemo(() => {
    const colors = new Set<string>();
    products.forEach((p: any) => p.colors?.forEach((c: string) => colors.add(c)));
    return Array.from(colors);
  }, [products]);

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
  };

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cartProduct = {
      id: product._id || product.id,
      name: product.name,
      category: product.category,
      mainCategory: product.mainCategory || category,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images?.[0] || product.image,
      badge: product.badge,
      discount: product.discount,
      isNew: product.isNew,
    };
    addToCart(cartProduct);
    toast.success(`${product.name} added to cart!`);
  };

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case "FEATURED":
        return "bg-blue-500 text-white";
      case "BOOSTED":
        return "bg-purple-500 text-white";
      case "PREMIUM":
        return "bg-amber-500 text-white";
      case "BESTSELLER":
        return "bg-green-500 text-white";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  const isLoading = loadingCategories || loadingProducts;

  if (error && !isLoading && categories.length === 0 && products.length === 0) {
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

  return (
    <MobileLayout>
      <header className="sticky top-0 z-40 bg-background pt-2 pb-1 border-b border-border/50">
        <div className="px-4 py-1 flex items-center gap-1 text-xs text-muted-foreground">
          <Link to="/" className="mr-2" data-testid="link-back">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </Link>
          <span className="font-medium text-foreground capitalize">{category}</span>
        </div>

        <div className="px-4 py-2 flex items-center gap-3">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex-1 flex items-center gap-2 bg-card rounded-full px-4 py-2.5 shadow-soft border border-border"
            data-testid="button-search"
          >
            <Search className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground text-sm flex-1 text-left">
              Search "{matchedCategory?.name || category}"
            </span>
          </button>
          <Link to="/notifications" className="p-2" data-testid="link-notifications">
            <Bell className="w-5 h-5 text-foreground" />
          </Link>
          <Link to="/cart" className="p-2 relative" data-testid="link-cart">
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      <MegaMenu open={megaMenuOpen} onOpenChange={setMegaMenuOpen} />
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />

      {loadingCategories ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : subCategories.length > 0 ? (
        <div className="px-4 py-4">
          <h2 className="text-sm font-semibold text-foreground mb-3" data-testid="text-subcategories-heading">Subcategories</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {subCategories.map((sub: any, index: number) => (
              <Link
                key={sub.name || index}
                to={`/category/${category}?filter=${encodeURIComponent(sub.name)}`}
                className="flex-shrink-0 px-4 py-2 bg-card rounded-full border border-border text-sm text-foreground hover-elevate"
                data-testid={`link-subcategory-${index}`}
              >
                {sub.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <ProductFilters
        availableSizes={availableSizes}
        availableColorNames={availableColors}
        selectedSizes={selectedSizes}
        selectedColors={selectedColors}
        onSizeChange={setSelectedSizes}
        onColorChange={setSelectedColors}
        onClearFilters={clearFilters}
      />

      <div className="px-4 py-2 bg-muted/30 border-b border-border">
        <p className="text-sm text-muted-foreground" data-testid="text-results-count">
          Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
          {(selectedSizes.length > 0 || selectedColors.length > 0) && (
            <span className="text-primary"> (filtered)</span>
          )}
        </p>
      </div>

      {loadingProducts ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Loading products...</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 py-4 pb-24">
          {filteredProducts.map((product: any, index: number) => (
            <Link
              key={product._id || product.id || index}
              to={`/product/${product._id || product.id}`}
              className="bg-card rounded-xl overflow-hidden border border-border animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
              data-testid={`card-product-${product._id || product.id || index}`}
            >
              <div className="relative aspect-[3/4]">
                <img
                  src={product.images?.[0] || product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {product.badge && (
                  <span
                    className={cn(
                      "absolute top-2 left-2 px-2 py-0.5 text-xs font-bold rounded",
                      getBadgeStyle(product.badge)
                    )}
                  >
                    {product.badge}
                  </span>
                )}

                <button
                  className="absolute top-2 right-2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center transition-all z-10 hover:scale-110"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  data-testid={`button-wishlist-${product._id || product.id || index}`}
                >
                  <Heart className={cn("w-4 h-4", isInWishlist(product._id || product.id) ? "fill-primary text-primary" : "text-muted-foreground")} />
                </button>

                {product.rating && (
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-card/90 px-2 py-1 rounded text-xs">
                    <span className="font-medium">{Number(product.rating).toFixed(1)}</span>
                    <Star className="w-3 h-3 fill-warning text-warning" />
                    {product.reviews && (
                      <span className="text-muted-foreground">| {product.reviews}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="p-3">
                <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
                  <h3 className="font-bold text-xs text-foreground uppercase tracking-wide truncate">
                    {product.brand || "Brand"}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground truncate mb-2">{product.name}</p>

                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {product.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <span className="font-bold text-sm text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.discount && (
                    <span className="text-xs text-success font-medium">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>

                {product.sizes && product.sizes.length > 0 && (
                  <div className="flex items-center gap-1 mt-2 flex-wrap">
                    {product.sizes.slice(0, 4).map((size: string) => (
                      <span key={size} className="px-2 py-1 text-[10px] bg-slate-100 rounded text-slate-800 font-medium">
                        {size}
                      </span>
                    ))}
                    {product.sizes.length > 4 && (
                      <span className="text-[10px] text-slate-500 font-medium ml-1">+{product.sizes.length - 4}</span>
                    )}
                  </div>
                )}

                {product.deliveryDays && (
                  <p className="text-xs text-success mt-2">
                    Delivery in {product.deliveryDays} days
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loadingProducts && filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-4">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg text-foreground mb-2" data-testid="text-no-products">No products found</h3>
          <p className="text-sm text-muted-foreground text-center mb-4">
            Try adjusting your filters to find what you're looking for
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium"
            data-testid="button-clear-filters"
          >
            Clear Filters
          </button>
        </div>
      )}

      <BottomNav />
    </MobileLayout>
  );
};

export default CategoryPage;
