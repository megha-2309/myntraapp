import { useState, useEffect } from "react";
import { Search, Eye, Ban, CheckCircle, Package, ListChecks, Wallet, Calendar, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { admin } from "@/lib/api";
import { toast } from "sonner";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive"> = {
    active: "default",
    inactive: "secondary",
    blocked: "destructive",
  };
  return <Badge data-testid={`badge-status-${status}`} variant={variants[status] || "secondary"}>{status}</Badge>;
};

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await admin.getUsers();
      setUsers(response.data?.users || response.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleBlock = async (user: any) => {
    const isBlocked = user.status === "blocked";
    const newStatus = isBlocked ? "active" : "blocked";
    try {
      await admin.updateUser(user.id || user._id, { status: newStatus });
      toast.success(`User ${newStatus.toUpperCase()}`);
      fetchUsers();
    } catch (err) {
      toast.error("Failed to update user status");
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase()) ||
      user.businessName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-users">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading users...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-users">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} data-testid="button-retry-users">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-users-title">User Management</h1>
        <p className="text-muted-foreground">Manage platform users and their subscriptions</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold" data-testid="text-total-users">{users.length}</p>
            <p className="text-xs text-muted-foreground">Total Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-500" data-testid="text-active-users">{users.filter(u => u.status === "active").length}</p>
            <p className="text-xs text-muted-foreground">Active Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary" data-testid="text-users-with-package">{users.filter(u => u.packageId).length}</p>
            <p className="text-xs text-muted-foreground">With Package</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold" data-testid="text-active-listings">{users.reduce((sum, u) => sum + (u.activeListings || 0), 0)}</p>
            <p className="text-xs text-muted-foreground">Active Listings</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, or business..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search-users"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle data-testid="text-users-count">Users ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div key={user.id || user._id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg" data-testid={`card-user-${user.id || user._id}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium" data-testid={`text-user-name-${user.id || user._id}`}>{user.name}</h4>
                    {getStatusBadge(user.status)}
                    {user.packageName && (
                      <Badge variant="outline" className="text-primary border-primary">
                        {user.packageName}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{user.businessName}</p>
                  <p className="text-xs text-muted-foreground">{user.email} • {user.cityName}</p>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center hidden sm:block">
                    <p className="font-medium">{user.activeListings}/{user.totalListings}</p>
                    <p className="text-xs text-muted-foreground">Listings</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="font-medium">{formatPrice(user.walletBalance || 0)}</p>
                    <p className="text-xs text-muted-foreground">Wallet</p>
                  </div>
                  {user.packageExpiresAt && (
                    <div className="text-center hidden md:block">
                      <p className="font-medium">{user.packageExpiresAt}</p>
                      <p className="text-xs text-muted-foreground">Expires</p>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="icon" onClick={() => setSelectedUser(user)} data-testid={`button-view-user-${user.id || user._id}`}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle>User Details</DialogTitle>
                        </DialogHeader>
                        {selectedUser && (
                          <div className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-medium">{selectedUser.name}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Business</p>
                                <p className="font-medium">{selectedUser.businessName}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="font-medium">{selectedUser.email}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Phone</p>
                                <p className="font-medium">{selectedUser.phone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Location</p>
                                <p className="font-medium">{selectedUser.areaName}, {selectedUser.cityName}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Joined</p>
                                <p className="font-medium">{selectedUser.joinedAt}</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                              <Card>
                                <CardContent className="p-3 text-center">
                                  <ListChecks className="h-5 w-5 text-primary mx-auto mb-1" />
                                  <p className="font-bold">{selectedUser.activeListings}</p>
                                  <p className="text-xs text-muted-foreground">Active Listings</p>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3 text-center">
                                  <Wallet className="h-5 w-5 text-green-500 mx-auto mb-1" />
                                  <p className="font-bold">{formatPrice(selectedUser.walletBalance || 0)}</p>
                                  <p className="text-xs text-muted-foreground">Wallet</p>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3 text-center">
                                  <Package className="h-5 w-5 text-purple-500 mx-auto mb-1" />
                                  <p className="font-bold">{selectedUser.packageName || "None"}</p>
                                  <p className="text-xs text-muted-foreground">Package</p>
                                </CardContent>
                              </Card>
                            </div>

                            {selectedUser.packageExpiresAt && (
                              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">Package expires on {selectedUser.packageExpiresAt}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        {user.status === "blocked" ? (
                          <Button variant="outline" size="icon" className="text-green-500" data-testid={`button-unblock-user-${user.id || user._id}`}>
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button variant="outline" size="icon" className="text-destructive" data-testid={`button-block-user-${user.id || user._id}`}>
                            <Ban className="h-4 w-4" />
                          </Button>
                        )}
                      </DialogTrigger>
                      <DialogContent className="max-w-sm">
                        <DialogHeader>
                          <DialogTitle>{user.status === "blocked" ? "Unblock User" : "Block User"}</DialogTitle>
                        </DialogHeader>
                        <div className="py-4">
                          <p className="text-sm">
                            Are you sure you want to {user.status === "blocked" ? "unblock" : "block"}{" "}
                            <span className="font-semibold text-foreground">{user.name}</span>?
                          </p>
                          {user.status !== "blocked" && (
                            <p className="text-xs text-muted-foreground mt-2">
                              They will be immediately logged out and unable to access their account.
                            </p>
                          )}
                        </div>
                        <div className="flex justify-end gap-2">
                          <DialogTrigger asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogTrigger>
                          <DialogTrigger asChild>
                            <Button
                              variant={user.status === "blocked" ? "default" : "destructive"}
                              onClick={() => handleToggleBlock(user)}
                            >
                              {user.status === "blocked" ? "Yes, Unblock" : "Yes, Block"}
                            </Button>
                          </DialogTrigger>
                        </div>
                      </DialogContent>
                    </Dialog>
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
