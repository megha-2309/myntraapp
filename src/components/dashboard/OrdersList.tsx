import { Package, Truck, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const formatPrice = (price: number) => '₹' + price.toLocaleString('en-IN');

interface RecentOrder {
  id: string;
  productName: string;
  customerName: string;
  date: string;
  amount: number;
  status: "pending" | "shipped" | "delivered";
}

const recentOrders: RecentOrder[] = [
  { id: "ORD-001", productName: "Cotton Kurta Set", customerName: "Rahul S.", date: "Today", amount: 1299, status: "pending" },
  { id: "ORD-002", productName: "Denim Jeans", customerName: "Priya M.", date: "Yesterday", amount: 899, status: "shipped" },
  { id: "ORD-003", productName: "Sport Shoes", customerName: "Amit K.", date: "2 days ago", amount: 2499, status: "delivered" },
  { id: "ORD-004", productName: "Summer Dress", customerName: "Sneha R.", date: "3 days ago", amount: 1599, status: "delivered" },
];

const statusConfig = {
  pending: { icon: Package, color: "text-warning bg-warning/10" },
  shipped: { icon: Truck, color: "text-secondary bg-secondary/10" },
  delivered: { icon: CheckCircle2, color: "text-success bg-success/10" },
};

const OrdersList = () => {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Recent Orders</h3>
        <button className="text-xs text-primary font-medium">View All</button>
      </div>
      <div className="space-y-3">
        {recentOrders.map((order) => {
          const status = statusConfig[order.status];
          const StatusIcon = status.icon;

          return (
            <div
              key={order.id}
              className="flex items-center gap-3 p-3 bg-background rounded-xl"
            >
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", status.color)}>
                <StatusIcon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground truncate">
                  {order.productName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.customerName} · {order.date}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm text-foreground">
                  {formatPrice(order.amount)}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {order.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersList;
