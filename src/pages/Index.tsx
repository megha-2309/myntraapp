import { useState, useMemo, useEffect, useRef } from "react";
import { Search, Heart, ChevronDown, Bell, User, Star, ChevronRight, X, Check } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import BottomNav from "@/components/layout/BottomNav";
import MegaMenu from "@/components/layout/MegaMenu";
import SearchOverlay from "@/components/layout/SearchOverlay";
import SplashScreen from "@/components/SplashScreen";
import CategoryCircles from "@/components/home/CategoryCircles";
import PromoBanner from "@/components/home/PromoBanner";
import HeroBanner from "@/components/home/HeroBanner";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useListings, ListingItem } from "@/contexts/ListingsContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { Skeleton } from "@/components/ui/skeleton";
import { user as userApi } from "@/lib/api";
import { toast } from "sonner";

interface SubCategory {
  _id: string;
  name: string;
  microCategories?: { _id: string; name: string }[];
}

interface CategoryData {
  _id: string;
  name: string;
  icon?: string;
  subCategories: SubCategory[];
}

const formatPrice = (price: number): string => {
  return `\u20B9${price.toLocaleString('en-IN')}`;
};

const ProductGridCard = ({ product, index }: { product: ListingItem; index: number }) => {
  const getBadgeStyle = (adType: string) => {
    switch (adType) {
      case "featured":
        return "bg-blue-500 text-white";
      case "boosted":
        return "bg-purple-500 text-white";
      case "premium":
        return "bg-amber-500 text-white";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  const getBadgeText = (adType: string) => {
    switch (adType) {
      case "featured":
        return "FEATURED";
      case "boosted":
        return "BESTSELLER";
      case "premium":
        return "PREMIUM";
      default:
        return null;
    }
  };

  const badgeText = getBadgeText(product.adType);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isFavorite = isInWishlist(product.id || product._id);

  return (
    <Link
      to={`/product/${product.id}`}
      data-testid={`card-product-${product.id}`}
      className="bg-card rounded-xl overflow-hidden border border-border animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {badgeText && (
          <span className={cn(
            "absolute top-2 left-2 px-2 py-0.5 text-xs font-bold rounded",
            getBadgeStyle(product.adType)
          )}>
            {badgeText}
          </span>
        )}
        <button
          className="absolute top-2 right-2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center transition-all z-10 hover:scale-110"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product as any);
          }}
        >
          <Heart className={cn("w-4 h-4", isFavorite ? "fill-primary text-primary" : "text-muted-foreground")} />
        </button>
        {product.rating > 0 && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-card/90 px-2 py-1 rounded text-xs">
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <Star className="w-3 h-3 fill-warning text-warning" />
            <span className="text-muted-foreground">| {product.reviews}</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-xs text-foreground uppercase tracking-wide truncate">
            {product.brand || product.category}
          </h3>
        </div>
        <p className="text-xs text-muted-foreground truncate mb-2">{product.name}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-bold text-sm text-foreground">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
          )}
          {product.discount && product.discount > 0 && (
            <span className="text-xs text-green-600 font-medium">{product.discount}% off</span>
          )}
        </div>
      </div>
    </Link>
  );
};

const ProductSkeleton = () => (
  <div className="bg-card rounded-xl overflow-hidden border border-border">
    <Skeleton className="aspect-[3/4] w-full" />
    <div className="p-3 space-y-2">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-4 w-16" />
    </div>
  </div>
);

const Index = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem("splashShown");
  });
  const [activeCategory, setActiveCategory] = useState("fashion");
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [pincode, setPincode] = useState("132001");
  const [showSortModal, setShowSortModal] = useState(false);
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [pincodeInput, setPincodeInput] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [genderFilter, setGenderFilter] = useState("all");
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const {
    products,
    loading,
    getProductsByCategory,
    getFeaturedProducts,
    getBoostedProducts,
    getPremiumProducts
  } = useListings();

  useEffect(() => {
    userApi.getCategories()
      .then(res => {
        const data = res.data;
        setCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => { });
  }, []);

  const categoryTabs = useMemo(() => {
    const tabs = [{ id: "all", name: "All" }];
    const priority = ["Men", "Women", "Kids", "Fashion", "Beauty", "Home & Living"];
    const sorted = [...categories].sort((a, b) => {
      const ai = priority.indexOf(a.name);
      const bi = priority.indexOf(b.name);
      if (ai === -1 && bi === -1) return a.name.localeCompare(b.name);
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
    sorted.forEach(cat => {
      tabs.push({ id: cat.name.toLowerCase(), name: cat.name });
    });
    return tabs;
  }, [categories]);

  const activeSubcategories = useMemo(() => {
    if (activeTab === "all") return [];
    const cat = categories.find(c => c.name.toLowerCase() === activeTab);
    return cat?.subCategories || [];
  }, [activeTab, categories]);

  const filteredProducts = useMemo(() => {
    let prods = getProductsByCategory(activeTab);

    if (genderFilter !== "all") {
      prods = prods.filter(p => (p.mainCategory || '').toLowerCase() === genderFilter);
    }

    if (selectedSubcategory) {
      const subLower = selectedSubcategory.toLowerCase();
      prods = prods.filter(p => {
        const pSubcat = (p.subcategory || '').toLowerCase();
        const pCat = (p.category || '').toLowerCase();
        return pSubcat === subLower ||
          pCat === subLower ||
          pSubcat.includes(subLower) ||
          subLower.includes(pSubcat) ||
          pCat.includes(subLower) ||
          subLower.includes(pCat);
      });
    }

    if (sortBy === "price_low_high") {
      prods = [...prods].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_high_low") {
      prods = [...prods].sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      prods = [...prods].sort((a, b) => (b.isNew ? -1 : 1));
    }

    return prods;
  }, [activeTab, selectedSubcategory, genderFilter, sortBy, getProductsByCategory]);

  const featuredProducts = useMemo(() => {
    const featured = getFeaturedProducts();
    if (activeTab === "all") return featured;
    return featured.filter(p => p.mainCategory === activeTab);
  }, [activeTab, getFeaturedProducts]);

  const boostedProducts = useMemo(() => {
    const boosted = getBoostedProducts();
    if (activeTab === "all") return boosted;
    return boosted.filter(p => p.mainCategory === activeTab);
  }, [activeTab, getBoostedProducts]);

  const premiumProducts = useMemo(() => {
    const premium = getPremiumProducts();
    if (activeTab === "all") return premium;
    return premium.filter(p => p.mainCategory === activeTab);
  }, [activeTab, getPremiumProducts]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedSubcategory(null);
  };

  const handlePincodeClick = () => {
    setPincodeInput(pincode);
    setShowPincodeModal(true);
  };

  const handlePincodeSubmit = () => {
    if (/^\d{6}$/.test(pincodeInput.trim())) {
      setPincode(pincodeInput.trim());
      setShowPincodeModal(false);
      toast.success(`Delivery location updated to ${pincodeInput.trim()}`);
    } else {
      toast.error("Please enter a valid 6-digit pincode.");
    }
  };

  if (showSplash) {
    return (
      <SplashScreen
        onComplete={() => {
          sessionStorage.setItem("splashShown", "true");
          setShowSplash(false);
        }}
      />
    );
  }

  return (
    <MobileLayout>
      <header className="sticky top-0 z-40 bg-card">
        <div
          className="px-4 py-3 flex items-center gap-2 border-b border-border cursor-pointer hover:bg-muted/30 transition-colors"
          onClick={handlePincodeClick}
        >
          <svg className="w-5 h-5 text-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="text-sm text-muted-foreground">Deliver to</span>
          <span className="text-sm font-bold text-foreground">{pincode}</span>
          <ChevronDown className="w-4 h-4 text-foreground" />
        </div>

        <div className="px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <button
            onClick={() => setSearchOpen(true)}
            data-testid="button-search"
            className="flex-1 bg-muted/50 rounded-full px-4 py-2.5 flex items-center gap-2"
          >
            <span className="text-muted-foreground text-sm">Search "Dresses"</span>
            <Search className="w-5 h-5 text-muted-foreground ml-auto" />
          </button>
          <Link to="/notifications" className="p-2" data-testid="link-notifications">
            <Bell className="w-6 h-6 text-foreground" />
          </Link>
          <Link to="/wishlist" className="p-2" data-testid="link-wishlist">
            <Heart className="w-6 h-6 text-foreground" />
          </Link>
          <Link to="/user-dashboard" className="p-2" data-testid="link-profile">
            <User className="w-6 h-6 text-foreground" />
          </Link>
        </div>

        <div className="border-b border-border">
          <div
            ref={categoryScrollRef}
            className="flex items-center overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                data-testid={`tab-category-${tab.id}`}
                className={cn(
                  "flex-shrink-0 px-4 py-3 text-sm font-semibold tracking-wide transition-colors relative whitespace-nowrap",
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-foreground"
                )}
              >
                {tab.name}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
            <button
              onClick={() => setMegaMenuOpen(true)}
              data-testid="button-mega-menu"
              className="flex-shrink-0 p-3"
            >
              <svg className="w-6 h-6 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </button>
          </div>
        </div>

        {activeSubcategories.length > 0 && (
          <div className="border-b border-border bg-muted/30">
            <div
              className="flex items-center overflow-x-auto gap-1 px-3 py-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
            >
              <button
                onClick={() => setSelectedSubcategory(null)}
                data-testid="tab-subcategory-all"
                className={cn(
                  "flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                  !selectedSubcategory
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground border border-border"
                )}
              >
                All
              </button>
              {activeSubcategories.map((sub) => (
                <button
                  key={sub._id}
                  onClick={() => setSelectedSubcategory(sub.name)}
                  data-testid={`tab-subcategory-${sub._id}`}
                  className={cn(
                    "flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                    selectedSubcategory === sub.name
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground border border-border"
                  )}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <CategoryCircles
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <PromoBanner />
      <HeroBanner />

      <div className="px-4 pb-24 bg-card">
        {loading ? (
          <div className="py-4">
            <Skeleton className="h-6 w-40 mb-4" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map(i => <ProductSkeleton key={i} />)}
            </div>
          </div>
        ) : (
          <>
            {featuredProducts.length > 0 && !selectedSubcategory && (
              <div className="mb-6">
                <h2 className="text-lg font-bold text-foreground py-4">FEATURED ADS</h2>
                <div className="grid grid-cols-2 gap-3">
                  {featuredProducts.slice(0, 4).map((product, index) => (
                    <ProductGridCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </div>
            )}

            {boostedProducts.length > 0 && !selectedSubcategory && (
              <div className="mb-6">
                <h2 className="text-lg font-bold text-foreground py-4">BEST SELLERS</h2>
                <div className="grid grid-cols-2 gap-3">
                  {boostedProducts.slice(0, 4).map((product, index) => (
                    <ProductGridCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </div>
            )}

            {premiumProducts.length > 0 && !selectedSubcategory && (
              <div className="mb-6">
                <h2 className="text-lg font-bold text-foreground py-4">TOP RANK</h2>
                <div className="grid grid-cols-2 gap-3">
                  {premiumProducts.slice(0, 4).map((product, index) => (
                    <ProductGridCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </div>
            )}

            <h2 className="text-lg font-bold text-foreground py-4">
              {selectedSubcategory
                ? selectedSubcategory.toUpperCase()
                : activeTab === "all"
                  ? "TRENDING NOW"
                  : `${activeTab.toUpperCase()} COLLECTION`}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {filteredProducts.slice(0, 8).map((product, index) => (
                <ProductGridCard key={product.id} product={product} index={index} />
              ))}
            </div>

            {filteredProducts.length === 0 && !loading && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No products found in this category</p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border z-30 max-w-[420px] mx-auto">
        <div className="flex items-center justify-around py-3">
          <button onClick={() => setShowGenderModal(true)} className="text-sm font-semibold text-foreground uppercase tracking-wide">Gender</button>
          <div className="w-px h-5 bg-border" />
          <button onClick={() => setShowSortModal(true)} className="flex items-center gap-2 text-sm font-semibold text-foreground uppercase tracking-wide">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4" />
            </svg>
            Sort
          </button>
          <div className="w-px h-5 bg-border" />
          <button onClick={() => setShowFilterModal(true)} className="flex items-center gap-2 text-sm font-semibold text-foreground uppercase tracking-wide">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
            </svg>
            Filter
          </button>
        </div>
      </div>

      <MegaMenu open={megaMenuOpen} onOpenChange={setMegaMenuOpen} />
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
      <BottomNav />

      {/* Gender Modal */}
      {showGenderModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in" onClick={() => setShowGenderModal(false)}>
          <div className="bg-card w-full max-w-[420px] rounded-t-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-bold text-lg text-foreground">Filter by Gender</h3>
              <button onClick={() => setShowGenderModal(false)} className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-2">
              {['all', 'men', 'women', 'kids'].map((gender) => (
                <button
                  key={gender}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                  onClick={() => {
                    setGenderFilter(gender);
                    if (gender !== "all") setActiveTab(gender);
                    else setActiveTab("all");
                    setShowGenderModal(false);
                    toast.success(`Showing ${gender === 'all' ? 'All Products' : gender.charAt(0).toUpperCase() + gender.slice(1)}`);
                  }}
                >
                  <span className={`font-medium capitalize ${genderFilter === gender ? 'text-primary' : 'text-foreground'}`}>{gender === 'all' ? 'Unisex / All' : gender}</span>
                  {genderFilter === gender && <Check className="w-5 h-5 text-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sort Modal */}
      {showSortModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in" onClick={() => setShowSortModal(false)}>
          <div className="bg-card w-full max-w-[420px] rounded-t-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-bold text-lg text-foreground">Sort By</h3>
              <button onClick={() => setShowSortModal(false)} className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-2">
              {[
                { id: 'recommended', label: 'Recommended' },
                { id: 'newest', label: 'What\'s New' },
                { id: 'price_low_high', label: 'Price: Low to High' },
                { id: 'price_high_low', label: 'Price: High to Low' },
              ].map((sort) => (
                <button
                  key={sort.id}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                  onClick={() => {
                    setSortBy(sort.id);
                    setShowSortModal(false);
                    toast.success(`Sorted by ${sort.label}`);
                  }}
                >
                  <span className={`font-medium ${sortBy === sort.id ? 'text-primary' : 'text-foreground'}`}>{sort.label}</span>
                  {sortBy === sort.id && <Check className="w-5 h-5 text-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter Modal (Mock/Placeholder) */}
      {showFilterModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in" onClick={() => setShowFilterModal(false)}>
          <div className="bg-card w-full max-w-[420px] rounded-t-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom h-[60vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-bold text-lg text-foreground">Filters</h3>
              <button onClick={() => setShowFilterModal(false)} className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div>
                <h4 className="font-semibold mb-3">Price Range</h4>
                <div className="flex gap-2">
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm flex-1 text-center cursor-pointer hover:border-primary">Under ₹499</span>
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm flex-1 text-center cursor-pointer hover:border-primary">₹500 - ₹999</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Discount</h4>
                <div className="grid grid-cols-2 gap-2">
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm text-center cursor-pointer hover:border-primary">40% and above</span>
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm text-center cursor-pointer hover:border-primary">50% and above</span>
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm text-center cursor-pointer hover:border-primary">60% and above</span>
                  <span className="bg-muted px-4 py-2 border border-border rounded-lg text-sm text-center cursor-pointer hover:border-primary">70% and above</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border flex gap-3">
              <button onClick={() => { toast("Filters cleared"); setShowFilterModal(false); }} className="flex-1 px-4 py-2 border border-border rounded-lg font-semibold hover:bg-muted">Clear All</button>
              <button onClick={() => { toast.success("Filters applied"); setShowFilterModal(false); }} className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold">Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* Pincode Modal */}
      {showPincodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in" onClick={() => setShowPincodeModal(false)}>
          <div className="bg-card w-full max-w-[360px] rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-xl text-foreground">Select Location</h3>
                  <p className="text-sm text-muted-foreground mt-1">Check delivery availability</p>
                </div>
                <button onClick={() => setShowPincodeModal(false)} className="p-1 -mr-2 bg-muted/50 hover:bg-muted text-muted-foreground rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6 digit Pincode"
                    className="w-full px-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground font-medium text-lg tracking-wide placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handlePincodeSubmit()}
                  />
                  {pincodeInput.length === 6 && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                  )}
                </div>

                <button
                  onClick={handlePincodeSubmit}
                  disabled={pincodeInput.length !== 6}
                  className="w-full py-3.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 disabled:opacity-50 disabled:shadow-none hover:bg-primary/90 transition-all active:scale-[0.98]"
                >
                  Confirm Pincode
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </MobileLayout>
  );
};

export default Index;
