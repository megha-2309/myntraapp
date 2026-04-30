import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { admin } from "@/lib/api";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const COLORS = [
  "hsl(var(--primary))",
  "hsl(200 82% 52%)",
  "hsl(280 82% 52%)",
  "hsl(140 82% 42%)",
  "hsl(30 82% 52%)",
  "hsl(350 82% 52%)",
];

export default function AdminReports() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [salesReportData, setSalesReportData] = useState<any[]>([]);
  const [categoryWiseSales, setCategoryWiseSales] = useState<any[]>([]);
  const [packagePerformance, setPackagePerformance] = useState<any[]>([]);

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        setLoading(true);
        const [ordersRes, productsRes, transactionsRes, packagesRes] = await Promise.all([
          admin.getOrders(),
          admin.getProducts(),
          admin.getTransactions(),
          admin.getPackages(),
        ]);

        const orders = ordersRes.data?.data || ordersRes.data || [];
        const products = productsRes.data?.data || productsRes.data || [];
        const transactions = transactionsRes.data?.data || transactionsRes.data || [];
        const packages = packagesRes.data?.data || packagesRes.data || [];

        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const weeklyData = dayNames.map((name) => {
          const dayOrders = orders.filter((o: any) => {
            const d = new Date(o.createdAt || o.orderDate);
            return dayNames[d.getDay()] === name;
          });
          return {
            name,
            revenue: dayOrders.reduce((sum: number, o: any) => sum + (o.finalAmount || 0), 0),
            orders: dayOrders.length,
          };
        });
        setSalesReportData(weeklyData);

        const catMap: Record<string, number> = {};
        products.forEach((p: any) => {
          const cat = p.category || "Other";
          catMap[cat] = (catMap[cat] || 0) + 1;
        });
        const totalProducts = products.length || 1;
        const catData = Object.entries(catMap).map(([name, count], idx) => ({
          name,
          value: Math.round((count / totalProducts) * 100),
          color: COLORS[idx % COLORS.length],
        }));
        setCategoryWiseSales(catData.length > 0 ? catData : [{ name: "No Data", value: 100, color: COLORS[0] }]);

        const pkgData = packages.map((pkg: any) => {
          const pkgTransactions = transactions.filter(
            (t: any) => t.packageId === (pkg._id || pkg.id) || t.description?.includes(pkg.name)
          );
          return {
            name: pkg.name,
            revenue: pkgTransactions.reduce((sum: number, t: any) => sum + (t.amount || 0), 0) || (pkg.price || 0) * (pkg.subscribers || 0),
            subscribers: pkg.subscribers || pkgTransactions.length || 0,
          };
        });
        setPackagePerformance(pkgData);

        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load report data");
      } finally {
        setLoading(false);
      }
    };
    fetchReportData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-reports">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading reports...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-reports">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => window.location.reload()} data-testid="button-retry-reports">Retry</Button>
      </div>
    );
  }

  const totalPackageRevenue = packagePerformance.reduce((sum, p) => sum + p.revenue, 0) || 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-reports-title">Reports & Analytics</h1>
          <p className="text-muted-foreground">View platform performance reports</p>
        </div>
        <Select defaultValue="week">
          <SelectTrigger className="w-40" data-testid="select-period">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesReportData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryWiseSales}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {categoryWiseSales.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Package Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {packagePerformance.length === 0 ? (
                <p className="text-center text-muted-foreground py-8" data-testid="text-no-packages">No package data available</p>
              ) : (
                packagePerformance.map((pkg, idx) => (
                  <div key={pkg.name} className="flex items-center gap-4" data-testid={`row-package-${idx}`}>
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1 flex-wrap gap-1">
                        <p className="font-medium">{pkg.name}</p>
                        <p className="font-bold text-primary">{formatPrice(pkg.revenue)}</p>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground flex-wrap gap-1">
                        <span>{pkg.subscribers} subscribers</span>
                        <span>{Math.round(pkg.revenue / totalPackageRevenue * 100)}% of revenue</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
