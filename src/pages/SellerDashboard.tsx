import { useState, useEffect } from "react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Store,
  Package,
  ShoppingBag,
  Plus,
  Star,
  IndianRupee,
  BarChart3,
  Home,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate, Link } from "react-router-dom";
import { user, chat } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const MAIN_CATEGORIES = [
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "kids", label: "Kids" },
  { value: "home", label: "Home" },
];

const SellerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token && !!currentUser._id;
  const isSellerActive = currentUser.isSellerActive || currentUser.role === 'seller';

  const [stats, setStats] = useState<any>({
    totalSales: 0,
    totalOrders: 0,
    activeListings: 0,
    totalProducts: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [products, setProducts] = useState<any[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [chats, setChats] = useState<any[]>([]);
  const [chatsLoading, setChatsLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    originalPrice: "",
    category: "",
    mainCategory: "",
    description: "",
    image: "",
    sizes: [] as string[],
    stock: "",
  });

  const fetchProducts = async () => {
    try {
      const res = await user.getSellerProducts(currentUser._id);
      setProducts(res.data?.products || res.data || []);
    } catch (err) {
      console.error("Failed to fetch seller products:", err);
      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoggedIn || !isSellerActive) return;

    const fetchStats = async () => {
      try {
        const res = await user.getSellerStats(currentUser._id);
        const data = res.data || {};
        setStats({
          totalSales: data.totalSales || 0,
          totalOrders: data.totalOrders || 0,
          activeListings: data.activeListings || 0,
          totalProducts: data.totalProducts || 0,
        });
      } catch (err) {
        console.error("Failed to fetch seller stats:", err);
      } finally {
        setStatsLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const res = await user.getCategories();
        setCategories(res.data?.categories || res.data || []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };

    const fetchChats = async () => {
      try {
        const res = await chat.getSellerChats(currentUser._id);
        setChats(res.data || []);
      } catch (err) {
        setChats([]);
      } finally {
        setChatsLoading(false);
      }
    };

    fetchStats();
    fetchProducts();
    fetchCategories();
    fetchChats();
  }, [isLoggedIn, isSellerActive, currentUser._id]);

  const handleSizeToggle = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.price) {
      toast({ title: "Error", description: "Product name and price are required", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      await user.createSellerProduct({
        name: formData.name,
        brand: formData.brand,
        price: Number(formData.price),
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
        category: formData.category,
        mainCategory: formData.mainCategory,
        description: formData.description,
        images: formData.image ? [formData.image] : [],
        image: formData.image || "",
        sizes: formData.sizes,
        stock: formData.stock ? Number(formData.stock) : 0,
        sellerId: currentUser._id,
      });
      toast({ title: "Success", description: "Product added successfully" });
      setDialogOpen(false);
      setFormData({
        name: "", brand: "", price: "", originalPrice: "", category: "",
        mainCategory: "", description: "", image: "", sizes: [], stock: "",
      });
      setProductsLoading(true);
      fetchProducts();
    } catch (err) {
      console.error("Failed to create product:", err);
      toast({ title: "Error", description: "Failed to add product", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isLoggedIn || !isSellerActive) {
    return (
      <MobileLayout>
        <Header variant="back" title="Seller Dashboard" showSearch={false} />
        <div className="px-4 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
          <Store className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-lg font-bold text-foreground mb-2" data-testid="text-seller-inactive">
            {!isLoggedIn ? "Please login first" : "Become a Seller"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6 text-center">
            {!isLoggedIn
              ? "Sign in to access the seller dashboard"
              : "Purchase a seller plan to start selling on MYNTRA"}
          </p>
          <Button
            onClick={() => navigate(!isLoggedIn ? '/login' : '/seller-packages')}
            data-testid="button-activate-seller"
          >
            {!isLoggedIn ? "Login" : "View Seller Plans"}
          </Button>
        </div>
        <BottomNav />
      </MobileLayout>
    );
  }

  const statCards = [
    { label: "Total Sales", value: statsLoading ? "..." : formatPrice(stats.totalSales), icon: IndianRupee },
    { label: "Total Orders", value: statsLoading ? "..." : stats.totalOrders, icon: ShoppingBag },
    { label: "Active Listings", value: statsLoading ? "..." : stats.activeListings, icon: BarChart3 },
    { label: "Total Products", value: statsLoading ? "..." : stats.totalProducts, icon: Package },
  ];

  return (
    <MobileLayout>
      <Header variant="back" title="Seller Dashboard" showSearch={false} />

      <div className="px-4 pb-24">
        <div className="flex items-center justify-between gap-2 mt-4 mb-4 flex-wrap">
          <h1 className="text-lg font-bold text-foreground" data-testid="text-seller-welcome">
            Welcome, {currentUser.name || "Seller"}
          </h1>
          {currentUser.sellerPlan && (
            <Badge className="no-default-hover-elevate no-default-active-elevate" data-testid="badge-seller-plan">
              {currentUser.sellerPlan}
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {statCards.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="w-4 h-4 text-primary" />
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
                <p className="text-xl font-bold text-foreground" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}>
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-base font-bold text-foreground mb-3">Customer Messages</h2>
          {chatsLoading ? (
            <div className="space-y-3">
              {[1, 2].map(i => (
                <Card key={i}><CardContent className="p-4"><Skeleton className="h-12 w-full" /></CardContent></Card>
              ))}
            </div>
          ) : chats.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No new messages</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {chats.map((c, i) => {
                const buyerId = c.buyer._id || c.buyer.id;
                return (
                  <Link to={`/product/${c.product._id}?chat=true&buyer=${buyerId}`} key={i} className="block">
                    <Card className="hover:bg-muted/50 transition-colors">
                      <CardContent className="p-4 flex gap-3 items-center">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold flex-shrink-0">
                          {c.buyer.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-0.5">
                            <h4 className="font-semibold text-sm truncate">{c.buyer.name || "Customer"} <span className="text-muted-foreground font-normal text-xs">• {c.product.name}</span></h4>
                            <span className="text-[10px] text-muted-foreground">{new Date(c.updatedAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{c.lastMessage}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <h2 className="text-base font-bold text-foreground">My Products</h2>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-add-product">
                <Plus className="w-4 h-4 mr-1" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div>
                  <Label>Product Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter product name"
                    data-testid="input-product-name"
                  />
                </div>
                <div>
                  <Label>Brand</Label>
                  <Input
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Enter brand name"
                    data-testid="input-product-brand"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Price *</Label>
                    <Input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="₹0"
                      data-testid="input-product-price"
                    />
                  </div>
                  <div>
                    <Label>Original Price</Label>
                    <Input
                      type="number"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      placeholder="₹0"
                      data-testid="input-product-original-price"
                    />
                  </div>
                </div>
                <div>
                  <Label>Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(val) => setFormData({ ...formData, category: val })}
                  >
                    <SelectTrigger data-testid="select-product-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat: any) => (
                        <SelectItem key={cat._id || cat.id} value={cat._id || cat.id || cat.name}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Main Category</Label>
                  <Select
                    value={formData.mainCategory}
                    onValueChange={(val) => setFormData({ ...formData, mainCategory: val })}
                  >
                    <SelectTrigger data-testid="select-product-main-category">
                      <SelectValue placeholder="Select main category" />
                    </SelectTrigger>
                    <SelectContent>
                      {MAIN_CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Product description"
                    data-testid="input-product-description"
                  />
                </div>
                <div>
                  <Label>Image URL</Label>
                  <Input
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                    data-testid="input-product-image"
                  />
                </div>
                <div>
                  <Label>Sizes</Label>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {SIZES.map((size) => (
                      <div key={size} className="flex items-center gap-1.5">
                        <Checkbox
                          id={`size-${size}`}
                          checked={formData.sizes.includes(size)}
                          onCheckedChange={() => handleSizeToggle(size)}
                          data-testid={`checkbox-size-${size.toLowerCase()}`}
                        />
                        <Label htmlFor={`size-${size}`} className="text-sm cursor-pointer">
                          {size}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Stock</Label>
                  <Input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="0"
                    data-testid="input-product-stock"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={submitting}
                  data-testid="button-submit-product"
                >
                  {submitting ? "Adding..." : "Add Product"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {productsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Skeleton className="w-20 h-20 rounded-md flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                      <Skeleton className="h-4 w-1/4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4" data-testid="text-no-products">No products yet</p>
              <Button onClick={() => setDialogOpen(true)} data-testid="button-add-first-product">
                <Plus className="w-4 h-4 mr-1" />
                Add Your First Product
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {products.map((product) => {
              const productId = product._id || product.id;
              return (
                <Card key={productId} data-testid={`card-product-${productId}`}>
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="w-20 h-20 rounded-md bg-muted overflow-hidden flex-shrink-0">
                        {product.images?.[0] || product.image ? (
                          <img
                            src={product.images?.[0] || product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-8 h-8 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-foreground text-sm truncate" data-testid={`text-product-name-${productId}`}>
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-1 flex-shrink-0 flex-wrap">
                            {product.isFeatured && (
                              <Badge
                                className="bg-primary text-primary-foreground no-default-hover-elevate no-default-active-elevate"
                                data-testid={`badge-featured-${productId}`}
                              >
                                <Star className="w-3 h-3 mr-0.5" />
                                Featured
                              </Badge>
                            )}
                            <Badge
                              className={cn(
                                "capitalize no-default-hover-elevate no-default-active-elevate",
                                product.status === "active"
                                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                  : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                              )}
                              data-testid={`badge-status-${productId}`}
                            >
                              {product.status || "active"}
                            </Badge>
                          </div>
                        </div>
                        <p className="font-bold text-primary text-sm mt-1" data-testid={`text-product-price-${productId}`}>
                          {formatPrice(product.price || 0)}
                        </p>
                        {product.brand && (
                          <p className="text-xs text-muted-foreground mt-0.5">{product.brand}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <p className="text-sm font-medium text-foreground">You can also shop as a buyer</p>
                <p className="text-xs text-muted-foreground">Browse and purchase products from other sellers</p>
              </div>
              <Button variant="outline" size="sm" asChild data-testid="button-shop-now">
                <Link to="/">
                  <Home className="w-4 h-4 mr-1" />
                  Shop Now
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </MobileLayout>
  );
};

export default SellerDashboard;
