import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { SellerSidebar } from "./SellerSidebar";
import { cn } from "@/lib/utils";
import { Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SellerLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token") || localStorage.getItem("authToken");
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isLoggedIn = !!token && !!currentUser._id;
  const isSellerActive =
    currentUser.isSellerActive || currentUser.role === "seller";

  if (!isLoggedIn || !isSellerActive) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4 max-w-sm">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Store className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2
            className="text-xl font-bold text-foreground mb-2"
            data-testid="text-seller-gate"
          >
            {!isLoggedIn ? "Please login first" : "Become a Seller"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {!isLoggedIn
              ? "Sign in to access the seller dashboard"
              : "Purchase a seller plan to start selling on MYNTRA"}
          </p>
          <Button
            onClick={() =>
              navigate(!isLoggedIn ? "/login" : "/seller-packages")
            }
            data-testid="button-seller-gate-action"
          >
            {!isLoggedIn ? "Login" : "View Seller Plans"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <SellerSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <main className={cn("flex-1 min-h-screen transition-all duration-300")}>
        <div className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
