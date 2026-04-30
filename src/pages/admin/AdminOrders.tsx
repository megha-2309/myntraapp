import { useState, useEffect } from "react";
import { Search, Download, Eye, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { admin } from "@/lib/api";
import { toast } from "sonner";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const getPaymentStatusBadge = (status: string) => {
  const config: Record<string, { variant: "default" | "secondary" | "destructive"; icon: React.ElementType }> = {
    success: { variant: "default", icon: CheckCircle },
    pending: { variant: "secondary", icon: Clock },
    failed: { variant: "destructive", icon: XCircle },
    refunded: { variant: "secondary", icon: XCircle },
  };
  const { variant, icon: Icon } = config[status] || config.pending;
  return (
    <Badge variant={variant} className="gap-1" data-testid={`badge-payment-${status}`}>
      <Icon className="h-3 w-3" /> {status}
    </Badge>
  );
};

const getOrderStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    confirmed: "default",
    pending: "secondary",
    cancelled: "destructive",
  };
  return <Badge variant={variants[status] || "secondary"} data-testid={`badge-order-${status}`}>{status}</Badge>;
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const handleDownloadInvoice = (order: any) => {
    try {
      const invoiceText = `
MYNTRA ADMIN - INVOICE
======================
Order ID: ${order.orderId}
Date: ${order.createdAt}
User: ${order.userName}

Package: ${order.packageName} Plan
Amount: ${formatPrice(order.amount)}
Discount: ${formatPrice(order.discount)}
Final Amount: ${formatPrice(order.finalAmount)}

Payment Method: ${order.paymentMethod?.toUpperCase() || 'N/A'}
Payment Status: ${order.paymentStatus}
Order Status: ${order.status}
      `.trim();

      const blob = new Blob([invoiceText], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Invoice_${order.orderId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Invoice downloaded successfully");
    } catch (e) {
      toast.error("Failed to generate invoice");
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await admin.getOrders();
        setOrders(response.data?.orders || response.data || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch orders");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.orderId?.toLowerCase().includes(search.toLowerCase()) ||
      order.userName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesPayment = paymentFilter === "all" || order.paymentStatus === paymentFilter;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const stats = {
    total: orders.length,
    confirmed: orders.filter(o => o.status === "confirmed").length,
    pending: orders.filter(o => o.status === "pending").length,
    revenue: orders.filter(o => o.paymentStatus === "success").reduce((sum, o) => sum + (o.finalAmount || 0), 0),
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-orders">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading orders...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-orders">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} data-testid="button-retry-orders">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-orders-title">Order Management</h1>
        <p className="text-muted-foreground">Manage package purchase orders</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold" data-testid="text-total-orders">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total Orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-500" data-testid="text-confirmed-orders">{stats.confirmed}</p>
            <p className="text-xs text-muted-foreground">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-500" data-testid="text-pending-orders">{stats.pending}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary" data-testid="text-revenue">{formatPrice(stats.revenue)}</p>
            <p className="text-xs text-muted-foreground">Revenue</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search-orders"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40" data-testid="select-order-status">
                <SelectValue placeholder="Order Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger className="w-40" data-testid="select-payment-status">
                <SelectValue placeholder="Payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle data-testid="text-orders-count">Package Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id || order._id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg" data-testid={`card-order-${order.id || order._id}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium" data-testid={`text-order-id-${order.id || order._id}`}>{order.orderId}</h4>
                    {getOrderStatusBadge(order.status)}
                    {getPaymentStatusBadge(order.paymentStatus)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.userName} • {order.packageName} Plan
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {order.createdAt} • {order.paymentMethod?.toUpperCase()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    {order.discount > 0 && (
                      <p className="text-xs text-muted-foreground line-through">{formatPrice(order.amount)}</p>
                    )}
                    <p className="font-bold text-primary" data-testid={`text-order-amount-${order.id || order._id}`}>{formatPrice(order.finalAmount)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="icon" onClick={() => setSelectedOrder(order)} data-testid={`button-view-order-${order.id || order._id}`}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Order Summary ({order.orderId})</DialogTitle>
                        </DialogHeader>
                        {selectedOrder && (
                          <div className="space-y-4 py-4">
                            <div className="flex items-center justify-between pb-4 border-b">
                              <div>
                                <p className="font-semibold text-lg">{selectedOrder.userName}</p>
                                <p className="text-sm text-muted-foreground">{selectedOrder.createdAt}</p>
                              </div>
                              <div className="flex flex-col gap-1 items-end">
                                {getOrderStatusBadge(selectedOrder.status)}
                                {getPaymentStatusBadge(selectedOrder.paymentStatus)}
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <p className="text-muted-foreground">Package</p>
                                <p className="font-medium">{selectedOrder.packageName} Plan</p>
                              </div>
                              <div className="flex justify-between">
                                <p className="text-muted-foreground">Amount</p>
                                <p className="font-medium">{formatPrice(selectedOrder.amount)}</p>
                              </div>
                              {selectedOrder.discount > 0 && (
                                <div className="flex justify-between text-green-500">
                                  <p>Discount</p>
                                  <p>-{formatPrice(selectedOrder.discount)}</p>
                                </div>
                              )}
                              <div className="flex justify-between font-bold pt-2 border-t">
                                <p>Total Amount</p>
                                <p className="text-primary">{formatPrice(selectedOrder.finalAmount)}</p>
                              </div>
                            </div>
                            <div className="pt-4 border-t space-y-2">
                              <div className="flex justify-between">
                                <p className="text-muted-foreground">Payment Method</p>
                                <p className="font-medium">{selectedOrder.paymentMethod?.toUpperCase()}</p>
                              </div>
                              <div className="flex justify-between">
                                <p className="text-muted-foreground">Transaction ID</p>
                                <p className="font-medium">{selectedOrder.transactionId || 'N/A'}</p>
                              </div>
                            </div>
                            <Button className="w-full mt-4" onClick={() => handleDownloadInvoice(selectedOrder)}>
                              <Download className="h-4 w-4 mr-2" /> Download Invoice
                            </Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="icon" onClick={() => handleDownloadInvoice(order)} data-testid={`button-download-order-${order.id || order._id}`}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
