import { useState } from "react";
import { Home, Search, PlusCircle, ShoppingBag, User, Package, Tag, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";

interface NavItem {
  icon: typeof Home;
  label: string;
  path: string;
  isCenter?: boolean;
  showBadge?: boolean;
}

const navItems: NavItem[] = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Search, label: "Explore", path: "/category/men" },
  { icon: PlusCircle, label: "Post", path: "", isCenter: true },
  { icon: ShoppingBag, label: "Bag", path: "/cart", showBadge: true },
  { icon: User, label: "Profile", path: "/user-dashboard" },
];

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  const handleCenterClick = () => {
    setShowPopup(true);
  };

  const handlePostAd = () => {
    setShowPopup(false);
    navigate("/post-ad");
  };

  return (
    <>
      {/* Popup Overlay */}
      {showPopup && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setShowPopup(false)}
          />
          <div className="relative w-full max-w-[420px] bg-card rounded-t-3xl p-6 pb-8 animate-slide-up z-[61]">
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-foreground mb-4 text-center">What would you like to do?</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handlePostAd}
                className="flex flex-col items-center gap-3 p-4 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                  <Tag className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-foreground">Post Ad</p>
                  <p className="text-xs text-muted-foreground">Sell your items</p>
                </div>
              </button>
              
              <button
                onClick={() => {
                  setShowPopup(false);
                  navigate("/seller-packages");
                }}
                className="flex flex-col items-center gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary/70 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  <Package className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-foreground">Buy Package</p>
                  <p className="text-xs text-muted-foreground">Boost visibility</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-card border-t border-border shadow-soft z-50">
        <div className="flex items-center justify-around py-2 px-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <button
                  key="center-button"
                  onClick={handleCenterClick}
                  className="flex items-center justify-center -mt-6"
                >
                  <div className="w-14 h-14 gradient-primary rounded-full flex items-center justify-center shadow-card">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </button>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors relative",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.showBadge && totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                      {totalItems > 9 ? "9+" : totalItems}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default BottomNav;
