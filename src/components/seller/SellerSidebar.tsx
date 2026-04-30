import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Plus,
  ClipboardList,
  IndianRupee,
  Crown,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  Store,
  Home,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/seller-dashboard" },
  { icon: Package, label: "My Products", path: "/seller-dashboard/products" },
  { icon: Plus, label: "Add Product", path: "/seller-dashboard/add-product" },
  { icon: ClipboardList, label: "Orders", path: "/seller-dashboard/orders" },
  { icon: IndianRupee, label: "Earnings", path: "/seller-dashboard/earnings" },
  { icon: Crown, label: "My Plan", path: "/seller-dashboard/plan" },
  { icon: Settings, label: "Settings", path: "/seller-dashboard/settings" },
];

interface SellerSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function SellerSidebar({ collapsed, onToggle }: SellerSidebarProps) {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div
      className={cn(
        "flex flex-col h-full bg-card border-r border-border",
        !isMobile && (collapsed ? "w-16" : "w-64"),
        isMobile && "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Store className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground text-sm">Seller Hub</span>
              {currentUser.sellerPlan && (
                <Badge className="ml-2 no-default-hover-elevate no-default-active-elevate capitalize text-[10px]">
                  {currentUser.sellerPlan}
                </Badge>
              )}
            </div>
          </div>
        )}
        {!isMobile && (
          <Button variant="ghost" size="icon" onClick={onToggle} data-testid="button-toggle-sidebar">
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {(!collapsed || isMobile) && (
        <div className="px-4 py-3 border-b border-border">
          <p className="text-xs text-muted-foreground">Welcome back,</p>
          <p className="text-sm font-semibold text-foreground truncate" data-testid="text-seller-name">
            {currentUser.name || "Seller"}
          </p>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/seller-dashboard"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                  )
                }
                data-testid={`link-seller-${item.label.toLowerCase().replace(/\s/g, '-')}`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {(!collapsed || isMobile) && <span className="text-sm">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-2 border-t border-border space-y-1">
        <button
          onClick={() => navigate("/")}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-colors",
            "text-muted-foreground hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-50"
          )}
          data-testid="button-go-to-store"
        >
          <Home className="h-5 w-5 flex-shrink-0" />
          {(!collapsed || isMobile) && <span className="text-sm">Go to Store</span>}
        </button>
        <button
          onClick={handleLogout}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-colors",
            "text-destructive hover:bg-destructive/10"
          )}
          data-testid="button-seller-logout"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {(!collapsed || isMobile) && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block h-screen sticky top-0">
        <SidebarContent />
      </aside>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden fixed top-4 left-4 z-50 bg-card shadow-md"
            data-testid="button-mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent isMobile />
        </SheetContent>
      </Sheet>
    </>
  );
}
