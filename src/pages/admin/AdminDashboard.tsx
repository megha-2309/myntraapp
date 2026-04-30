import { ListChecks, Package, Users, IndianRupee, Star, Trophy, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { useAdminData, useOrders } from "@/hooks/useAdminData";
import { Skeleton } from "@/components/ui/skeleton";

const salesReportData = [
  { name: "Mon", sales: 45000 },
  { name: "Tue", sales: 38000 },
  { name: "Wed", sales: 52000 },
  { name: "Thu", sales: 68000 },
  { name: "Fri", sales: 59000 },
  { name: "Sat", sales: 72000 },
  { name: "Sun", sales: 45000 },
];

const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    pending: "secondary",
    confirmed: "outline",
    success: "default",
    failed: "destructive",
    cancelled: "destructive",
  };
  return <Badge variant={variants[status] || "secondary"}>{status}</Badge>;
};

export default function AdminDashboard() {
  const { stats, loading: statsLoading, error: statsError } = useAdminData();
  const { orders, loading: ordersLoading } = useOrders();

  const statCards = [
    { title: "Total Listings", value: stats.totalListings.toLocaleString(), icon: ListChecks, color: "text-blue-500" },
    { title: "Active Packages", value: stats.activePackages, icon: Package, color: "text-green-500" },
    { title: "Total Users", value: stats.totalUsers, icon: Users, color: "text-purple-500" },
    { title: "Total Revenue", value: formatPrice(stats.totalRevenue), icon: IndianRupee, color: "text-primary" },
    { title: "Featured Ads", value: stats.featuredAdsCount, icon: Star, color: "text-yellow-500" },
    { title: "Best Sellers", value: stats.bestSellerAdsCount, icon: Trophy, color: "text-orange-500" },
    { title: "Top Rank", value: stats.topRankCount, icon: TrendingUp, color: "text-emerald-500" },
  ];

  if (statsError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to MYNTRA Listing Portal Admin Panel</p>
        </div>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          <p>Error loading dashboard data. Make sure the backend server is running on port 5000.</p>
          <p className="text-sm mt-2">Run: <code className="bg-red-100 px-2 py-1 rounded">npm run server</code></p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to MYNTRA Listing Portal Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsLoading ? (
          // Loading skeletons
          Array.from({ length: 7 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-20" />
              </CardContent>
            </Card>
          ))
        ) : (
          statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Charts & Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesReportData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [formatPrice(value), "Revenue"]}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Package Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Package Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {ordersLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : orders && orders.length > 0 ? (
                orders.slice(0, 5).map((order: any) => (
                  <div key={order._id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{order.orderId}</p>
                      <p className="text-xs text-muted-foreground">{order.userName} • {order.packageName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatPrice(order.finalAmount)}</p>
                      {getStatusBadge(order.paymentStatus)}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No orders yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
