import { useState, useEffect } from "react";
import { Check, Package, Star, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import { user } from "@/lib/api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const formatPrice = (price: number) => '₹' + price.toLocaleString('en-IN');

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const SellerPackages = () => {
  const [sellerPackages, setSellerPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const response = await user.getPackages();
        setSellerPackages(response.data?.packages || response.data || []);
      } catch (err) {
        setError("Failed to load packages. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const handleSelectPackage = async (pkg: any) => {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!currentUser._id) {
      toast.error("Please login first");
      navigate('/login');
      return;
    }

    try {
      setPurchasingId(pkg._id || pkg.id);

      if (pkg.price > 0) {
        // Step 1: Load Razorpay script
        const res = await loadRazorpayScript();
        if (!res) {
          toast.error("Razorpay SDK failed to load. Are you online?");
          setPurchasingId(null);
          return;
        }

        // Step 2: Fetch Razorpay Key
        const keyRes = await user.getRazorpayKey();
        if (!keyRes.data.key) {
          toast.error("Contact admin to add Razorpay Key in settings.");
          setPurchasingId(null);
          return;
        }

        // Step 3: Create Order on Backend
        const rzpOrderRes = await user.createRazorpayOrder(pkg.price);
        if (!rzpOrderRes.data || !rzpOrderRes.data.id) {
          toast.error("Server error. Please try again.");
          setPurchasingId(null);
          return;
        }

        // Step 4: Open Razorpay Checkout
        const paymentObject = new (window as any).Razorpay({
          key: keyRes.data.key,
          amount: rzpOrderRes.data.amount,
          currency: rzpOrderRes.data.currency,
          name: "Myntra Clone",
          description: `Subscription: ${pkg.name}`,
          order_id: rzpOrderRes.data.id,
          handler: async function (response: any) {
            try {
              // Step 5: Verify Payment
              await user.verifyRazorpayPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });

              // Payment Success -> Activate plan
              const purchaseRes = await user.purchasePlan({ userId: currentUser._id, packageId: pkg._id || pkg.id });
              const updatedUser = { ...currentUser, ...purchaseRes.data?.user };
              localStorage.setItem('user', JSON.stringify(updatedUser));
              toast.success(`Plan ${pkg.name} purchased successfully!`);
              navigate('/payment-success?type=seller-plan');
            } catch (err) {
              toast.error("Payment verification failed.");
            } finally {
              setPurchasingId(null);
            }
          },
          prefill: {
            name: currentUser.name || "User",
            contact: currentUser.phone || "",
          },
          theme: {
            color: "#fb2c86",
          },
          modal: {
            ondismiss: function () {
              setPurchasingId(null);
            }
          }
        });
        paymentObject.on('payment.failed', function (response: any) {
          toast.error("Payment Failed. Try again.");
          setPurchasingId(null);
        });
        paymentObject.open();

      } else {
        // Free package
        const response = await user.purchasePlan({ userId: currentUser._id, packageId: pkg._id || pkg.id });
        const updatedUser = { ...currentUser, ...response.data?.user };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        toast.success("Free Plan activated successfully!");
        navigate('/payment-success?type=seller-plan');
        setPurchasingId(null);
      }

    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to purchase plan. Please try again.");
      setPurchasingId(null);
    }
  };

  return (
    <MobileLayout>
      <Header variant="seller" showSearch={false} />

      <div className="px-4 py-4 pb-24 space-y-4">
        <div className="animate-fade-in">
          <h1 className="text-xl font-bold text-foreground">Seller Packages</h1>
          <p className="text-sm text-muted-foreground">
            Boost your visibility and reach more buyers.
          </p>
        </div>

        <div className="bg-card rounded-2xl p-4 shadow-card animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Current Status
            </p>
            <button className="text-primary text-sm font-medium">Manage</button>
          </div>

          <div className="bg-background rounded-xl p-4 border border-border">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Basic Plan</p>
                <h3 className="text-lg font-bold text-foreground">Free Lister</h3>
                <p className="text-sm text-muted-foreground">
                  3 active listings remaining.
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-secondary" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Listings Used</span>
                <span className="font-medium text-foreground">7/10</span>
              </div>
              <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full gradient-primary rounded-full"
                  style={{ width: "70%" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Available Upgrades
          </p>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          )}

          {error && (
            <div className="bg-destructive/10 text-destructive rounded-xl p-4 text-center text-sm">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-4">
              {sellerPackages.map((pkg: any, index: number) => (
                <div
                  key={pkg.id || pkg._id || index}
                  className={cn(
                    "bg-card rounded-2xl p-5 shadow-card animate-slide-up relative overflow-hidden",
                    pkg.isPopular && "ring-2 ring-primary"
                  )}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {pkg.isPopular && (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2">
                      <span className="gradient-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {pkg.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {pkg.description || (pkg.id === "starter" && "Perfect for closet cleanouts") || (pkg.id === "growth" && "For growing businesses") || (pkg.id === "pro" && "For power sellers") || ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {formatPrice(pkg.price)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        / {pkg.period || pkg.duration || "month"}
                      </p>
                    </div>
                  </div>

                  {pkg.features && (
                    <div className="space-y-2 mb-4">
                      {pkg.features.map((feature: string, i: number) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => handleSelectPackage(pkg)}
                    disabled={purchasingId === (pkg._id || pkg.id)}
                    className={cn(
                      "w-full py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2",
                      pkg.isPopular
                        ? "gradient-primary text-primary-foreground shadow-card"
                        : "border border-border text-foreground hover:border-primary",
                      purchasingId === (pkg._id || pkg.id) && "opacity-70 cursor-not-allowed"
                    )}
                    data-testid={`button-select-package-${pkg._id || pkg.id}`}
                  >
                    {purchasingId === (pkg._id || pkg.id) ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Select ${pkg.name}`
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </MobileLayout>
  );
};

export default SellerPackages;
