import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  BarChart3,
  TrendingUp,
  ArrowRight,
  Crown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { user } from "@/lib/api";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

const SellerDashboardHome = () => {
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [stats, setStats] = useState<any>({
    totalSales: 0,
    totalOrders: 0,
    activeListings: 0,
    totalProducts: 0,
  });
  const [earnings, setEarnings] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, earningsRes, ordersRes] = await Promise.all([
          user.getSellerStats(currentUser._id),
          user.getSellerEarnings(currentUser._id),
          user.getSellerOrders(currentUser._id),
        ]);
        setStats(statsRes.data || {});
        setEarnings(earningsRes.data || {});
        setRecentOrders((ordersRes.data || []).slice(0, 5));
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser._id]);

  const statCards = [
    {
      label: "Total Sales",
      value: loading ? null : formatPrice(stats.totalSales || 0),
      icon: IndianRupee,
      color: "text-green-600",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      label: "Total Orders",
      value: loading ? null : stats.totalOrders || 0,
      icon: ShoppingBag,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      label: "Active Listings",
      value: loading ? null : stats.activeListings || 0,
      icon: BarChart3,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      label: "Total Products",
      value: loading ? null : stats.totalProducts || 0,
      icon: Package,
      color: "text-orange-600",
      bg: "bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground" data-testid="text-dashboard-title">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of your store performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          {currentUser.sellerPlan && (
            <Badge className="no-default-hover-elevate no-default-active-elevate capitalize gap-1">
              <Crown className="w-3 h-3" />
              {currentUser.sellerPlan} Plan
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  {stat.value !== null ? (
                    <p className="text-2xl font-bold text-foreground mt-1" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
                      {stat.value}
                    </p>
                  ) : (
                    <Skeleton className="h-8 w-24 mt-1" />
                  )}
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-base">Earnings Summary</CardTitle>
            <Link to="/seller-dashboard/earnings">
              <Button variant="ghost" size="sm" data-testid="link-view-earnings">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Completed Earnings</p>
                      <p className="text-lg font-bold text-foreground" data-testid="text-completed-earnings">
                        {formatPrice(earnings?.totalEarnings || 0)}
                      </p>
                    </div>
                  </div>
                  <Badge className="no-default-hover-elevate no-default-active-elevate bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400">
                    {earnings?.completedOrders || 0} orders
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                  <div className="flex items-center gap-3">
                    <IndianRupee className="w-5 h-5 text-amber-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Earnings</p>
                      <p className="text-lg font-bold text-foreground" data-testid="text-pending-earnings">
                        {formatPrice(earnings?.pendingEarnings || 0)}
                      </p>
                    </div>
                  </div>
                  <Badge className="no-default-hover-elevate no-default-active-elevate bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
                    {earnings?.pendingOrders || 0} orders
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-base">Recent Orders</CardTitle>
            <Link to="/seller-dashboard/orders">
              <Button variant="ghost" size="sm" data-testid="link-view-orders">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-14 w-full" />
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground" data-testid="text-no-orders">
                  No orders yet
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order._id}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/50"
                    data-testid={`order-row-${order._id}`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {order.orderId}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.userName || "Customer"} - {order.items?.length || 0} items
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-foreground">
                        {formatPrice(order.amount || 0)}
                      </p>
                      <Badge
                        className={`no-default-hover-elevate no-default-active-elevate text-[10px] capitalize ${
                          order.status === "delivered"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : order.status === "cancelled"
                            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        }`}
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="hover-elevate">
          <Link to="/seller-dashboard/add-product">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Add New Product</p>
                <p className="text-xs text-muted-foreground">List a new item in your store</p>
              </div>
            </CardContent>
          </Link>
        </Card>
        <Card className="hover-elevate">
          <Link to="/seller-dashboard/plan">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Crown className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Upgrade Plan</p>
                <p className="text-xs text-muted-foreground">Get better visibility for your products</p>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>
    </div>
  );
};

export default SellerDashboardHome;
