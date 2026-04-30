import { useState, useEffect } from "react";
import { Menu, Search, ShoppingBag, Bell, ArrowLeft, Heart, User } from "lucide-react";
import { Link } from "react-router-dom";
import DesktopMegaMenu from "./DesktopMegaMenu";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { admin } from "@/lib/api";

interface MainCategory {
  id: string;
  name: string;
  subCategories: any[];
}

interface HeaderProps {
  variant?: "default" | "back" | "seller" | "desktop";
  title?: string;
  cartCount?: number;
  showSearch?: boolean;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
}

const Header = ({
  variant = "default",
  title,
  showSearch = true,
  onMenuClick,
  onSearchClick,
  cartCount: propCartCount,
}: HeaderProps) => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<MainCategory[]>([]);
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const cartCount = propCartCount ?? totalItems;
  const wishlistCount = wishlist.length;

  useEffect(() => {
    if (variant === "desktop") {
      admin.getCategories()
        .then((res) => {
          const data = res.data?.categories || res.data || [];
          if (Array.isArray(data)) {
            setCategories(data);
          }
        })
        .catch(() => { });
    }
  }, [variant]);

  if (variant === "back") {
    return (
      <header className="sticky top-0 z-40 gradient-header py-4 px-4">
        <div className="flex items-center justify-between">
          <Link to="/kids-listing" className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="font-bold text-lg">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">Kids</span>
          </h1>
          <Link to="/cart" className="p-2 -mr-2 relative">
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>
    );
  }

  if (variant === "seller") {
    return (
      <header className="sticky top-0 z-40 bg-card py-4 px-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-lg">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">Kids</span>
          </h1>
          <div className="flex items-center gap-2">
            <Link to="/notifications" className="p-2 relative" data-testid="link-notifications">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </Link>
            <div className="w-9 h-9 rounded-full bg-secondary/20 overflow-hidden">
              <div className="w-full h-full gradient-primary opacity-50" />
            </div>
          </div>
        </div>
      </header>
    );
  }

  if (variant === "desktop") {
    return (
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="hidden md:flex items-center justify-between px-8 py-3">
          <Link to="/" className="font-bold text-2xl">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">CLOTHING</span>
          </Link>

          <nav className="flex items-center gap-8">
            {categories.slice(0, 4).map((cat) => (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <Link
                  to={`/category/${cat.id}`}
                  className={cn(
                    "py-4 px-2 text-sm font-semibold uppercase tracking-wide transition-colors",
                    hoveredCategory === cat.id
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  )}
                >
                  {cat.name}
                </Link>
                {hoveredCategory === cat.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-64 pl-10 pr-4 py-2 bg-muted/50 rounded-full text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Link to="/user-dashboard" className="p-2 hover:bg-muted rounded-full">
              <User className="w-5 h-5 text-foreground" />
            </Link>
            <Link to="/wishlist" className="p-2 hover:bg-muted rounded-full relative">
              <Heart className="w-5 h-5 text-foreground" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="p-2 hover:bg-muted rounded-full relative">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <DesktopMegaMenu
          activeCategory={hoveredCategory}
          onCategoryHover={setHoveredCategory}
          categories={categories}
        />
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 gradient-header py-4 px-4">
      <div className="flex items-center justify-between mb-3">
        <button className="p-2 -ml-2" onClick={onMenuClick}>
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="font-bold text-lg">
          <span className="text-primary">MYNTRA</span>
          <span className="text-foreground">Kids</span>
        </h1>
        <div className="flex items-center gap-1">
          <button className="p-2" onClick={onSearchClick}>
            <Search className="w-5 h-5 text-foreground" />
          </button>
          <Link to="/cart" className="p-2 -mr-2 relative">
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
      {showSearch && (
        <div className="relative" onClick={onSearchClick}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-3 bg-card rounded-xl text-sm shadow-soft border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            readOnly
          />
        </div>
      )}
    </header>
  );
};

export default Header;
