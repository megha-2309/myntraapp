import { useState, useEffect } from "react";
import { Search, Download, ArrowUpRight, ArrowDownRight, RefreshCw, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { admin } from "@/lib/api";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const getTypeBadge = (type: string) => {
  const config: Record<string, { icon: React.ElementType; color: string }> = {
    credit: { icon: ArrowDownRight, color: "text-green-500" },
    debit: { icon: ArrowUpRight, color: "text-destructive" },
    refund: { icon: RefreshCw, color: "text-yellow-500" },
  };
  const { icon: Icon, color } = config[type] || config.credit;
  return (
    <Badge variant="outline" className={`gap-1 ${color}`} data-testid={`badge-type-${type}`}>
      <Icon className="h-3 w-3" /> {type}
    </Badge>
  );
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive"> = {
    completed: "default",
    pending: "secondary",
    failed: "destructive",
  };
  return <Badge variant={variants[status] || "secondary"} data-testid={`badge-status-${status}`}>{status}</Badge>;
};

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await admin.getTransactions();
        setTransactions(response.data?.transactions || response.data || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch transactions");
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.transactionId?.toLowerCase().includes(search.toLowerCase()) ||
      txn.userName?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || txn.type === typeFilter;
    const matchesStatus = statusFilter === "all" || txn.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || txn.category === categoryFilter;
    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  const stats = {
    totalCredits: transactions.filter(t => t.type === "credit" && t.status === "completed").reduce((sum, t) => sum + (t.amount || 0), 0),
    totalDebits: transactions.filter(t => t.type === "debit" && t.status === "completed").reduce((sum, t) => sum + (t.amount || 0), 0),
    pending: transactions.filter(t => t.status === "pending").length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-transactions">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading transactions...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-transactions">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} data-testid="button-retry-transactions">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-transactions-title">Transaction History</h1>
          <p className="text-muted-foreground">View all platform transactions</p>
        </div>
        <Button variant="outline" className="gap-2" data-testid="button-export-transactions">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <ArrowDownRight className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Credits</p>
                <p className="text-xl font-bold text-green-500" data-testid="text-total-credits">{formatPrice(stats.totalCredits)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <ArrowUpRight className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Total Debits</p>
                <p className="text-xl font-bold text-destructive" data-testid="text-total-debits">{formatPrice(stats.totalDebits)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-xl font-bold" data-testid="text-pending-count">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID or user..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search-transactions"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32" data-testid="select-type-filter">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="credit">Credit</SelectItem>
                <SelectItem value="debit">Debit</SelectItem>
                <SelectItem value="refund">Refund</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40" data-testid="select-category-filter">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="package_purchase">Package Purchase</SelectItem>
                <SelectItem value="wallet_topup">Wallet Top-up</SelectItem>
                <SelectItem value="payout">Payout</SelectItem>
                <SelectItem value="refund">Refund</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle data-testid="text-transactions-count">Transactions ({filteredTransactions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTransactions.map((txn) => (
              <div key={txn.id || txn._id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg" data-testid={`card-transaction-${txn.id || txn._id}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium" data-testid={`text-txn-id-${txn.id || txn._id}`}>{txn.transactionId}</h4>
                    {getTypeBadge(txn.type)}
                    {getStatusBadge(txn.status)}
                  </div>
                  <p className="text-sm text-muted-foreground">{txn.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {txn.userName} • {txn.method?.toUpperCase()} • {txn.createdAt}
                  </p>
                </div>

                <div className="text-right">
                  <p className={`text-xl font-bold ${txn.type === "credit" ? "text-green-500" : "text-destructive"}`} data-testid={`text-txn-amount-${txn.id || txn._id}`}>
                    {txn.type === "credit" ? "+" : "-"}{formatPrice(txn.amount || 0)}
                  </p>
                  {txn.packageName && (
                    <Badge variant="outline" className="text-xs">{txn.packageName}</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
