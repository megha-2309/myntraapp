import { useState, useEffect } from "react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Heart, ShoppingBag, Loader2, ArrowRight, Settings, CreditCard, LogOut, Info, MapPin, Search, ChevronRight, MessageCircle, X, Store, Pencil, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate, Link } from "react-router-dom";
import { user, chat } from "@/lib/api";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "sonner";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ads, setAds] = useState<any[]>([]);
  const [adsLoading, setAdsLoading] = useState(true);
  const [chats, setChats] = useState<any[]>([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const { wishlist } = useWishlist();

  const token = localStorage.getItem('token');
  const [userProfile, setUserProfile] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const currentUser = userProfile;
  const isLoggedIn = !!token && !!currentUser._id;

  useEffect(() => {
    if (!isLoggedIn) return;
    const fetchOrders = async () => {
      try {
        const res = await user.getUserOrders(currentUser._id);
        setOrders(res.data?.orders || res.data || []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };

    const fetchAds = async () => {
      try {
        const res = await user.getSellerProducts(currentUser._id);
        setAds(res.data?.products || res.data || []);
      } catch (err) {
        setAds([]);
      } finally {
        setAdsLoading(false);
      }
    };

    const fetchChats = async () => {
      try {
        const res = await chat.getUserChats(currentUser._id);
        setChats(res.data || []);
      } catch (err) {
        setChats([]);
      } finally {
        setChatsLoading(false);
      }
    };

    fetchOrders();
    fetchAds();
    fetchChats();
  }, [isLoggedIn, currentUser._id]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    navigate('/');
  };

  const handleEditProfile = () => {
    setEditName(currentUser.name || "");
    setEditPhone(currentUser.phone || "");
    setShowEditProfile(true);
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    const updatedUser = { ...currentUser, name: editName, phone: editPhone };

    // Update locally first for fast UI response
    setUserProfile(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));

    toast.success("Profile updated successfully!");
    setShowEditProfile(false);

    try {
      await user.updateProfile(currentUser._id, { name: editName, phone: editPhone });
    } catch (error) {
      console.error("Failed to update profile on server", error);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      confirmed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      shipped: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      delivered: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    };
    return (
      <Badge className={cn("capitalize no-default-hover-elevate no-default-active-elevate", variants[status] || variants.pending)}>
        {status || "pending"}
      </Badge>
    );
  };

  if (!isLoggedIn) {
    return (
      <MobileLayout>
        <Header variant="back" title="My Account" showSearch={false} />
        <div className="px-4 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
          <UserCircle className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-lg font-bold text-foreground mb-2" data-testid="text-login-prompt">Please login to continue</h2>
          <p className="text-sm text-muted-foreground mb-6 text-center">Sign in to view your orders, wishlist and account details</p>
          <Button onClick={() => navigate('/login')} data-testid="button-login">
            Login / Sign Up
          </Button>
        </div>
        <BottomNav />
      </MobileLayout>
    );
  }

  const firstLetter = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "U";

  const stats = [
    { label: "Orders", value: ordersLoading ? "..." : orders.length, icon: ShoppingBag, link: null },
    { label: "My Ads", value: adsLoading ? "..." : ads.length, icon: Package, link: null },
    { label: "Wishlist", value: wishlist.length, icon: Heart, link: "/wishlist" },
  ];

  return (
    <MobileLayout>
      <Header variant="back" title="My Account" showSearch={false} />

      <div className="px-4 pb-24">
        <Card className="mt-4 mb-4">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full bg-primary flex items-center justify-center flex-shrink-0"
                data-testid="avatar-user"
              >
                <span className="text-xl font-bold text-primary-foreground">{firstLetter}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-bold text-foreground text-lg" data-testid="text-user-name">
                    {currentUser.name || "User"}
                  </h2>
                  <Badge className="capitalize no-default-hover-elevate no-default-active-elevate" data-testid="badge-user-role">
                    {currentUser.role || "user"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground" data-testid="text-user-phone">
                  {currentUser.phone || "No phone added"}
                </p>
              </div>
              <Button variant="outline" size="icon" onClick={handleEditProfile} data-testid="button-edit-profile">
                <Pencil className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat) => (
            stat.link ? (
              <Link to={stat.link} key={stat.label}>
                <Card className="text-center h-full hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4">
                    <stat.icon className="w-5 h-5 mx-auto text-primary mb-2" />
                    <p className="text-xl font-bold text-foreground" data-testid={`text-stat-${stat.label.toLowerCase()}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </Link>
            ) : (
              <Card key={stat.label} className="text-center">
                <CardContent className="p-4">
                  <stat.icon className="w-5 h-5 mx-auto text-primary mb-2" />
                  <p className="text-xl font-bold text-foreground" data-testid={`text-stat-${stat.label.toLowerCase()}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            )
          ))}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="orders" data-testid="tab-orders">My Orders</TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">My Ads</TabsTrigger>
            <TabsTrigger value="chats" data-testid="tab-chats">Chats</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="mt-4 space-y-3">
            {ordersLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : orders.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4" data-testid="text-no-orders">No orders yet</p>
                  <Button asChild data-testid="button-shop-now">
                    <Link to="/">Shop Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              orders.map((order) => {
                const orderId = (order._id || order.id || "").toString();
                const shortId = orderId.slice(-6);
                const firstItem = order.items?.[0];
                const itemName = firstItem?.product?.name || firstItem?.name || "Item";
                const itemCount = order.items?.length || 1;

                return (
                  <Card key={orderId} data-testid={`card-order-${orderId}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground" data-testid={`text-order-id-${orderId}`}>
                            Order #{shortId}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ""}
                          </p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="font-medium text-foreground text-sm truncate" data-testid={`text-order-summary-${orderId}`}>
                        {itemName}{itemCount > 1 ? ` + ${itemCount - 1} more` : ""}
                      </p>
                      <p className="font-bold text-primary text-sm mt-1" data-testid={`text-order-total-${orderId}`}>
                        {formatPrice(order.totalAmount || order.total || 0)}
                      </p>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>

          <TabsContent value="ads" className="mt-4 space-y-3">
            {adsLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : ads.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4" data-testid="text-no-ads">No ads posted yet</p>
                  <Button asChild data-testid="button-post-ad">
                    <Link to="/post-ad">Post an Ad</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              ads.map((ad) => (
                <Card key={ad._id || ad.id} data-testid={`card-ad-${ad._id || ad.id}`}>
                  <CardContent className="p-4 flex gap-3 items-center">
                    <div className="w-16 h-16 rounded-md bg-muted overflow-hidden flex-shrink-0">
                      {ad.image || (ad.images && ad.images[0]) ? (
                        <img src={ad.image || ad.images?.[0]} alt={ad.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-6 h-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-sm text-foreground truncate" data-testid={`text-ad-name-${ad._id || ad.id}`}>{ad.name}</h4>
                        <Badge variant="outline" className={cn("text-[10px] capitalize", ad.status === 'active' ? "text-green-600 border-green-600" : "")}>{ad.status || 'Active'}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 text-foreground font-medium">{formatPrice(ad.price)} • <span className="text-muted-foreground font-normal">{ad.category}</span></p>
                      {ad.adType && ad.adType !== 'normal' && (
                        <Badge variant="secondary" className="mt-2 text-[10px] uppercase bg-primary/10 text-primary">{ad.adType}</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="chats" className="mt-4 space-y-3">
            {chatsLoading ? (
              <div className="space-y-3">
                {[1, 2].map(i => (
                  <Card key={i}><CardContent className="p-4"><Skeleton className="h-10 w-full" /></CardContent></Card>
                ))}
              </div>
            ) : chats.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No active chats</p>
                </CardContent>
              </Card>
            ) : (
              chats.map((c, i) => (
                <Link to={`/product/${c.product._id}?chat=true${c.isSellerView && c.otherUser ? `&buyer=${c.otherUser?._id || c.otherUser?.id}` : ''}`} key={i} className="block">
                  <Card className="hover:bg-muted/50 transition-colors">
                    <CardContent className="p-4 flex gap-3 items-center">
                      <div className="w-12 h-12 rounded bg-muted overflow-hidden flex-shrink-0">
                        {c.product.image ? (
                          <img src={c.product.image} className="w-full h-full object-cover" alt="" />
                        ) : <Package className="w-4 h-4 m-auto text-muted-foreground" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-semibold text-sm truncate">
                            {c.isSellerView ? `${c.otherUser?.name || 'Customer'}` : c.product.name}
                            {c.isSellerView && <span className="text-muted-foreground font-normal text-xs ml-1">• {c.product.name}</span>}
                          </h4>
                          <span className="text-[10px] text-muted-foreground">{new Date(c.updatedAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{c.lastMessage}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            )}
          </TabsContent>
        </Tabs>

        <div className="mt-6 space-y-3">
          {currentUser.role !== 'seller' && (
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => navigate('/seller-packages')}
              data-testid="button-become-seller"
            >
              <span className="flex items-center gap-2">
                <Store className="w-4 h-4" />
                Become a Seller
              </span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}

          {currentUser.role === 'seller' && (
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => navigate('/seller-dashboard')}
              data-testid="button-seller-dashboard"
            >
              <span className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                My Seller Dashboard
              </span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}

          <Button
            variant="outline"
            className="w-full justify-between text-destructive"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <BottomNav />

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-card w-full max-w-sm rounded-2xl shadow-xl overflow-hidden relative border border-border">
            <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
              <h3 className="font-bold text-lg text-foreground">Edit Profile</h3>
              <button
                onClick={() => setShowEditProfile(false)}
                className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Phone Number</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 font-semibold"
                  onClick={() => setShowEditProfile(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveProfile}
                  className="flex-1 bg-primary text-primary-foreground font-semibold"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MobileLayout>
  );
};

export default UserDashboard;
