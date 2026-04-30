import { useState, useEffect } from "react";
import { CheckCircle2, ArrowRight, ShoppingBag, Store } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import { Link, useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const isSeller = type === "seller-plan";

  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setCurrentUser(JSON.parse(userStr));
      } catch {}
    }
  }, []);

  const isSellerUser = currentUser?.role === "seller" || currentUser?.isSellerActive;

  return (
    <MobileLayout>
      <div className="min-h-screen gradient-header px-4 py-8 flex flex-col">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">Kids</span>
          </h1>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center animate-scale-in">
          <div className="bg-card rounded-3xl p-8 shadow-card w-full max-w-sm text-center">
            <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-soft">
              <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
            </div>

            {isSeller ? (
              <>
                <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-success-title">
                  Plan Activated!
                </h2>
                <p className="text-muted-foreground mb-6" data-testid="text-success-message">
                  Your seller plan is now active. Start listing your products on{" "}
                  <span className="text-primary font-semibold">MYNTRA</span>
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-success-title">
                  Order Placed!
                </h2>
                <p className="text-muted-foreground mb-6" data-testid="text-success-message">
                  Your order has been placed successfully. You can track it from your dashboard.
                </p>
              </>
            )}

            <div className="bg-background rounded-xl p-4 space-y-3 mb-6 text-left">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Order ID</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-order-id">
                  #ORD-{Date.now().toString().slice(-6)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className="text-sm font-medium text-green-600" data-testid="text-order-status">Confirmed</span>
              </div>
              {!isSeller && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Payment</span>
                  <span className="text-sm font-medium text-foreground" data-testid="text-payment-status">Successful</span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              {isSeller ? (
                <Link
                  to="/seller-dashboard"
                  className="w-full gradient-primary text-primary-foreground py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-card hover:opacity-90 transition-opacity"
                  data-testid="link-seller-dashboard"
                >
                  <Store className="w-5 h-5" />
                  Go to Seller Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <Link
                  to="/user-dashboard"
                  className="w-full gradient-primary text-primary-foreground py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-card hover:opacity-90 transition-opacity"
                  data-testid="link-user-dashboard"
                >
                  <ShoppingBag className="w-5 h-5" />
                  View My Orders
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
              <Link
                to="/"
                className="w-full py-3 text-muted-foreground font-medium hover:text-foreground transition-colors flex items-center justify-center"
                data-testid="link-continue-shopping"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          <p className="text-sm text-muted-foreground italic mt-8 text-center">
            {isSeller ? "Start listing and grow your business!" : "Thank you for shopping with us!"}
          </p>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-primary animate-pulse" />
          <div className="absolute top-40 right-16 w-3 h-3 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="absolute top-60 left-20 w-2 h-2 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-40 right-10 w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.3s" }} />
          <div className="absolute bottom-60 left-8 w-3 h-3 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "0.7s" }} />
        </div>
      </div>
    </MobileLayout>
  );
};

export default PaymentSuccess;
