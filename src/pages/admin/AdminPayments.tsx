import { useState, useEffect } from "react";
import { CreditCard, Smartphone, Building, Wallet, TrendingUp, CheckCircle, Clock, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { admin } from "@/lib/api";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

export default function AdminPayments() {
  const [orders, setOrders] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ordersRes, transactionsRes] = await Promise.all([
          admin.getOrders(),
          admin.getTransactions(),
        ]);
        setOrders(ordersRes.data?.data || ordersRes.data || []);
        setTransactions(transactionsRes.data?.data || transactionsRes.data || []);
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load payment data");
        setOrders([]);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-payments">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading payment data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-payments">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => window.location.reload()} data-testid="button-retry-payments">Retry</Button>
      </div>
    );
  }

  const stats = {
    totalRevenue: orders.filter(o => o.paymentStatus === "success").reduce((sum, o) => sum + (o.finalAmount || 0), 0),
    pendingPayments: orders.filter(o => o.paymentStatus === "pending").reduce((sum, o) => sum + (o.finalAmount || 0), 0),
    successRate: orders.length > 0 ? Math.round((orders.filter(o => o.paymentStatus === "success").length / orders.length) * 100) : 0,
    failedCount: orders.filter(o => o.paymentStatus === "failed").length,
  };

  const paymentMethodData = [
    { name: "UPI", value: orders.filter(o => o.paymentMethod === "upi").length, color: "hsl(var(--primary))" },
    { name: "Card", value: orders.filter(o => o.paymentMethod === "card").length, color: "hsl(200 82% 52%)" },
    { name: "Net Banking", value: orders.filter(o => o.paymentMethod === "netbanking").length, color: "hsl(280 82% 52%)" },
    { name: "Wallet", value: orders.filter(o => o.paymentMethod === "wallet").length, color: "hsl(140 82% 42%)" },
  ];

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-payments-title">Payment Management</h1>
        <p className="text-muted-foreground">Monitor payments and revenue</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold" data-testid="text-total-revenue">{formatPrice(stats.totalRevenue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-xl font-bold" data-testid="text-pending-payments">{formatPrice(stats.pendingPayments)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <p className="text-xl font-bold" data-testid="text-success-rate">{stats.successRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Failed</p>
                <p className="text-xl font-bold" data-testid="text-failed-count">{stats.failedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Gateway Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="font-medium">UPI Payments</p>
                  <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                </div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium">Card Payments</p>
                  <p className="text-xs text-muted-foreground">Credit & Debit Cards</p>
                </div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Building className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium">Net Banking</p>
                  <p className="text-xs text-muted-foreground">All major banks</p>
                </div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Wallet className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">Wallet Payments</p>
                  <p className="text-xs text-muted-foreground">Platform wallet balance</p>
                </div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8" data-testid="text-no-transactions">No transactions found</p>
            ) : (
              recentTransactions.map((txn) => (
                <div key={txn._id || txn.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg" data-testid={`row-transaction-${txn._id || txn.id}`}>
                  <div>
                    <p className="font-medium text-sm">{txn.transactionId}</p>
                    <p className="text-xs text-muted-foreground">{txn.userName} • {txn.description}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${txn.type === "credit" ? "text-green-500" : "text-destructive"}`}>
                      {txn.type === "credit" ? "+" : "-"}{formatPrice(txn.amount || 0)}
                    </p>
                    <Badge variant={txn.status === "completed" ? "default" : "secondary"}>{txn.status}</Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
