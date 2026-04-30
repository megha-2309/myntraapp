import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Crown,
  CheckCircle2,
  Star,
  Zap,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { user } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const planFeatures: Record<string, string[]> = {
  free: ["Up to 10 listings", "Basic visibility", "Standard support"],
  starter: [
    "Up to 5 listings",
    "Basic visibility",
    "Email support",
    "30 days validity",
  ],
  growth: [
    "Up to 20 listings",
    "Featured products",
    "Priority support",
    "60 days validity",
    "Higher search ranking",
  ],
  pro: [
    "Unlimited listings",
    "Featured + Boosted products",
    "Dedicated support",
    "90 days validity",
    "Top search ranking",
    "Analytics dashboard",
  ],
};

const planColors: Record<string, string> = {
  free: "text-muted-foreground",
  starter: "text-blue-600",
  growth: "text-purple-600",
  pro: "text-amber-600",
};

const SellerPlan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<any>(
    JSON.parse(localStorage.getItem("user") || "{}")
  );
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!currentUser._id) {
          const res = await user.getPackages();
          setPackages(res.data?.packages || res.data || []);
          setLoading(false);
          return;
        }

        const [packagesRes, profileRes] = await Promise.all([
          user.getPackages(),
          user.getSellerProfile(currentUser._id)
        ]);

        setPackages(packagesRes.data?.packages || packagesRes.data || []);

        if (profileRes.data) {
          const updatedUser = { ...currentUser, ...profileRes.data };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          setCurrentUser(updatedUser);
        }
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentUser._id]);

  const currentPlan = (currentUser.sellerPlan || "free").toLowerCase();
  const planExpiry = currentUser.sellerPlanExpiresAt;
  const features = planFeatures[currentPlan] || planFeatures.free;

  const handleUpgrade = async (pkg: any) => {
    try {
      setPurchasingId(pkg._id || pkg.id);

      if (pkg.price > 0) {
        // Step 1: Load Razorpay script
        const res = await loadRazorpayScript();
        if (!res) {
          toast({ title: "Error", description: "Razorpay SDK failed to load. Are you online?", variant: "destructive" });
          setPurchasingId(null);
          return;
        }

        // Step 2: Fetch Razorpay Key
        const keyRes = await user.getRazorpayKey();
        if (!keyRes.data.key) {
          toast({ title: "Error", description: "Contact admin to add Razorpay Key in settings.", variant: "destructive" });
          setPurchasingId(null);
          return;
        }

        // Step 3: Create Order on Backend
        const rzpOrderRes = await user.createRazorpayOrder(pkg.price);
        if (!rzpOrderRes.data || !rzpOrderRes.data.id) {
          toast({ title: "Error", description: "Server error. Please try again.", variant: "destructive" });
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
              setCurrentUser(updatedUser);

              toast({ title: "Success", description: `Plan ${pkg.name} purchased successfully!` });
              navigate('/payment-success?type=seller-plan');
            } catch (err) {
              toast({ title: "Error", description: "Payment verification failed.", variant: "destructive" });
            } finally {
              setPurchasingId(null);
            }
          },
          prefill: {
            name: currentUser.name || "User",
            contact: currentUser.phone || "",
          },
          theme: { color: "#fb2c86" },
          modal: { ondismiss: function () { setPurchasingId(null); } }
        });

        paymentObject.on('payment.failed', function () {
          toast({ title: "Error", description: "Payment Failed. Try again.", variant: "destructive" });
          setPurchasingId(null);
        });
        paymentObject.open();

      } else {
        // Free package bypasses razorpay
        const response = await user.purchasePlan({
          userId: currentUser._id,
          packageId: pkg._id || pkg.id,
        });
        const updatedUser = { ...currentUser, ...response.data?.user };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        toast({
          title: "Success",
          description: "Free Plan activated successfully!",
        });
        setPurchasingId(null);
      }
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to upgrade plan",
        variant: "destructive",
      });
      setPurchasingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground" data-testid="text-plan-title">
          My Plan
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your seller subscription and features
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle className="text-base">Current Plan</CardTitle>
          <Badge className="no-default-hover-elevate no-default-active-elevate capitalize gap-1">
            <Crown className="w-3 h-3" />
            {currentPlan}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div
              className={`w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center`}
            >
              <Crown className={`w-8 h-8 ${planColors[currentPlan] || "text-primary"}`} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground capitalize" data-testid="text-current-plan">
                {currentPlan} Plan
              </h3>
              {planExpiry && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    Expires:{" "}
                    {new Date(planExpiry).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground mb-3">
              Your plan includes:
            </p>
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">
          Available Upgrades
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-5">
                  <Skeleton className="h-40 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {packages
              .filter((pkg) => pkg.price > 0)
              .map((pkg) => {
                const pkgId = pkg._id || pkg.id;
                const isCurrentPlan =
                  currentUser.packageId === pkgId;
                return (
                  <Card
                    key={pkgId}
                    className={isCurrentPlan ? "ring-2 ring-primary" : ""}
                    data-testid={`card-package-${pkgId}`}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                        <h3 className="font-bold text-foreground text-lg">
                          {pkg.name}
                        </h3>
                        {isCurrentPlan && (
                          <Badge className="no-default-hover-elevate no-default-active-elevate">
                            Current
                          </Badge>
                        )}
                      </div>
                      <p className="text-2xl font-bold text-primary mb-1" data-testid={`text-price-${pkgId}`}>
                        {formatPrice(pkg.price)}
                        <span className="text-sm text-muted-foreground font-normal">
                          /{pkg.validity || 30} days
                        </span>
                      </p>

                      <div className="space-y-2 my-4">
                        {(pkg.features || []).map(
                          (feature: string, idx: number) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                              <span className="text-xs text-muted-foreground">
                                {feature}
                              </span>
                            </div>
                          )
                        )}
                        {pkg.listingLimit && (
                          <div className="flex items-center gap-2">
                            <Star className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                            <span className="text-xs text-muted-foreground">
                              Up to {pkg.listingLimit} listings
                            </span>
                          </div>
                        )}
                        {pkg.featuredAds && (
                          <div className="flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                            <span className="text-xs text-muted-foreground">
                              Featured product badges
                            </span>
                          </div>
                        )}
                      </div>

                      <Button
                        className="w-full"
                        variant={isCurrentPlan ? "outline" : "default"}
                        disabled={isCurrentPlan || purchasingId === pkgId}
                        onClick={() => handleUpgrade(pkg)}
                        data-testid={`button-upgrade-${pkgId}`}
                      >
                        {purchasingId === pkgId
                          ? "Processing..."
                          : isCurrentPlan
                            ? "Current Plan"
                            : "Upgrade"}
                        {!isCurrentPlan && (
                          <ArrowUpRight className="w-4 h-4 ml-1" />
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerPlan;
