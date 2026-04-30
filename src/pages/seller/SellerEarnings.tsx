import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  IndianRupee,
  TrendingUp,
  Clock,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import { user } from "@/lib/api";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

const SellerEarnings = () => {
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [earnings, setEarnings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await user.getSellerEarnings(currentUser._id);
        setEarnings(res.data || {});
      } catch (err) {
        console.error("Failed to fetch earnings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEarnings();
  }, [currentUser._id]);

  const summaryCards = [
    {
      label: "Total Earnings",
      value: formatPrice(earnings?.totalEarnings || 0),
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50 dark:bg-green-900/20",
      sub: `${earnings?.completedOrders || 0} delivered orders`,
    },
    {
      label: "Pending Earnings",
      value: formatPrice(earnings?.pendingEarnings || 0),
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50 dark:bg-amber-900/20",
      sub: `${earnings?.pendingOrders || 0} active orders`,
    },
    {
      label: "Completed Orders",
      value: earnings?.completedOrders || 0,
      icon: CheckCircle2,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20",
      sub: "Successfully delivered",
    },
    {
      label: "Total Revenue",
      value: formatPrice(
        (earnings?.totalEarnings || 0) + (earnings?.pendingEarnings || 0)
      ),
      icon: IndianRupee,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-900/20",
      sub: "All-time revenue",
    },
  ];

  const monthlyData = earnings?.monthlyData || {};
  const months = Object.keys(monthlyData);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground" data-testid="text-earnings-title">
          Earnings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your revenue and payment history
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) =>
          loading ? (
            <Card key={card.label}>
              <CardContent className="p-5">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ) : (
            <Card key={card.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {card.label}
                    </p>
                    <p
                      className="text-2xl font-bold text-foreground mt-1"
                      data-testid={`text-${card.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {card.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {card.sub}
                    </p>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}
                  >
                    <card.icon className={`w-5 h-5 ${card.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle className="text-base">Monthly Revenue</CardTitle>
          <BarChart3 className="w-5 h-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : months.length === 0 ? (
            <div className="text-center py-8">
              <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground" data-testid="text-no-monthly-data">
                No revenue data yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Revenue data will appear as you get orders
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {months.map((month) => {
                const amount = monthlyData[month];
                const maxAmount = Math.max(
                  ...Object.values(monthlyData).map(Number)
                );
                const percentage =
                  maxAmount > 0 ? (amount / maxAmount) * 100 : 0;
                return (
                  <div
                    key={month}
                    className="flex items-center gap-4"
                    data-testid={`row-month-${month}`}
                  >
                    <span className="text-sm text-muted-foreground w-24 flex-shrink-0">
                      {month}
                    </span>
                    <div className="flex-1 h-8 bg-muted rounded-md overflow-hidden">
                      <div
                        className="h-full bg-primary/20 rounded-md flex items-center px-3"
                        style={{ width: `${Math.max(percentage, 10)}%` }}
                      >
                        <span className="text-xs font-semibold text-foreground whitespace-nowrap">
                          {formatPrice(amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Payment Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">Payment Cycle</p>
              <p className="text-base font-semibold text-foreground mt-1">
                Weekly Settlements
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Earnings are settled every Monday
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">Commission Rate</p>
              <p className="text-base font-semibold text-foreground mt-1">
                {currentUser.sellerPlan === "pro"
                  ? "5%"
                  : currentUser.sellerPlan === "growth"
                  ? "8%"
                  : currentUser.sellerPlan === "starter"
                  ? "12%"
                  : "15%"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                Based on {currentUser.sellerPlan || "free"} plan
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerEarnings;
