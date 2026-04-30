import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Package,
  Plus,
  Star,
  Search,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { user } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

const SellerProducts = () => {
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const { toast } = useToast();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await user.getSellerProducts(currentUser._id);
      setProducts(res.data?.products || res.data || []);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentUser._id]);

  const handleToggleStatus = async (product: any) => {
    try {
      const newStatus = product.status === "active" ? "inactive" : "active";
      await user.updateSellerProduct(product._id || product.id, { status: newStatus });
      toast({ title: "Success", description: `Product ${newStatus === "active" ? "activated" : "deactivated"}` });
      fetchProducts();
    } catch (err) {
      toast({ title: "Error", description: "Failed to update product", variant: "destructive" });
    }
  };

  const handleDelete = async (productId: string) => {
    setDeleting(true);
    try {
      await user.deleteSellerProduct(productId);
      toast({ title: "Success", description: "Product deleted successfully" });
      setDeleteDialog(null);
      fetchProducts();
    } catch (err) {
      toast({ title: "Error", description: "Failed to delete product", variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !searchQuery ||
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && p.status === "active") ||
      (filter === "inactive" && p.status !== "active") ||
      (filter === "featured" && p.isFeatured);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground" data-testid="text-products-title">My Products</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your product listings ({products.length} total)
          </p>
        </div>
        <Button asChild data-testid="button-add-product">
          <Link to="/seller-dashboard/add-product">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-products"
          />
        </div>
        <div className="flex gap-2">
          {["all", "active", "inactive", "featured"].map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
              data-testid={`button-filter-${f}`}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-40 w-full rounded-lg mb-3" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2" data-testid="text-no-products">
              {searchQuery || filter !== "all" ? "No matching products" : "No products yet"}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {searchQuery || filter !== "all"
                ? "Try adjusting your search or filters"
                : "Start adding products to your store"}
            </p>
            {!searchQuery && filter === "all" && (
              <Button asChild data-testid="button-add-first-product">
                <Link to="/seller-dashboard/add-product">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Product
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const productId = product._id || product.id;
            return (
              <Card key={productId} data-testid={`card-product-${productId}`}>
                <CardContent className="p-4">
                  <div className="relative">
                    <div className="h-40 rounded-lg bg-muted overflow-hidden mb-3">
                      {product.image || product.images?.[0] ? (
                        <img
                          src={product.image || product.images?.[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-10 h-10 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="absolute top-2 right-2 flex gap-1.5">
                      {product.isFeatured && (
                        <Badge className="bg-primary text-primary-foreground no-default-hover-elevate no-default-active-elevate gap-0.5">
                          <Star className="w-3 h-3" /> Featured
                        </Badge>
                      )}
                      <Badge
                        className={cn(
                          "capitalize no-default-hover-elevate no-default-active-elevate",
                          product.status === "active"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        )}
                      >
                        {product.status || "active"}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground text-sm truncate" data-testid={`text-product-name-${productId}`}>
                    {product.name}
                  </h3>
                  {product.brand && (
                    <p className="text-xs text-muted-foreground mt-0.5">{product.brand}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <p className="text-lg font-bold text-primary" data-testid={`text-product-price-${productId}`}>
                      {formatPrice(product.price || 0)}
                    </p>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <p className="text-xs text-muted-foreground line-through">
                        {formatPrice(product.originalPrice)}
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Stock: {product.stock ?? "N/A"}
                  </p>

                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleStatus(product)}
                      data-testid={`button-toggle-${productId}`}
                    >
                      {product.status === "active" ? (
                        <><EyeOff className="w-3.5 h-3.5 mr-1" /> Deactivate</>
                      ) : (
                        <><Eye className="w-3.5 h-3.5 mr-1" /> Activate</>
                      )}
                    </Button>
                    <Dialog
                      open={deleteDialog === productId}
                      onOpenChange={(open) => setDeleteDialog(open ? productId : null)}
                    >
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" data-testid={`button-delete-${productId}`}>
                          <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Delete Product</DialogTitle>
                        </DialogHeader>
                        <p className="text-sm text-muted-foreground">
                          Are you sure you want to delete "{product.name}"? This action cannot be undone.
                        </p>
                        <DialogFooter className="gap-2">
                          <Button variant="outline" onClick={() => setDeleteDialog(null)}>Cancel</Button>
                          <Button
                            variant="destructive"
                            onClick={() => handleDelete(productId)}
                            disabled={deleting}
                            data-testid="button-confirm-delete"
                          >
                            {deleting ? "Deleting..." : "Delete"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SellerProducts;
