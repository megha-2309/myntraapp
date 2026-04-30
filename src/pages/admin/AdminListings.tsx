import { useState, useEffect, useCallback } from "react";
import { Search, Trash2, Star, Trophy, TrendingUp, MoreVertical, Package, Loader2, AlertCircle, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { admin } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Product {
  _id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  subcategory?: string;
  mainCategory: string;
  image?: string;
  images?: string[];
  sizes?: string[];
  colors?: string[];
  badge?: string;
  adType: "normal" | "featured" | "boosted" | "premium";
  isFeatured: boolean;
  isBoosted: boolean;
  isPremium: boolean;
  isNew: boolean;
  rating: number;
  reviews: number;
  stock: number;
  deliveryDays: number;
  material?: string;
  measurementType?: "metre" | "weight" | "normal";
  measurementValue?: string;
  status: "active" | "inactive" | "draft";
  sellerId?: string;
  createdAt?: string;
  updatedAt?: string;
}

const formatPrice = (price: number) => `\u20B9${price.toLocaleString('en-IN')}`;

const getStatusBadge = (status: string) => {
  const variants: Record<string, string> = {
    active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    inactive: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
    draft: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  };
  return <Badge className={cn("capitalize", variants[status] || "bg-gray-100")}>{status}</Badge>;
};

const getAdTypeBadge = (adType: string) => {
  const variants: Record<string, { bg: string; icon: React.ReactNode }> = {
    premium: { bg: "text-amber-600 border-amber-600", icon: <Trophy className="h-3 w-3" /> },
    boosted: { bg: "text-purple-600 border-purple-600", icon: <TrendingUp className="h-3 w-3" /> },
    featured: { bg: "text-blue-600 border-blue-600", icon: <Star className="h-3 w-3" /> },
    normal: { bg: "text-gray-600 border-gray-600", icon: null },
  };
  const variant = variants[adType] || variants.normal;
  return (
    <Badge variant="outline" className={cn("gap-1 capitalize", variant.bg)}>
      {variant.icon}
      {adType}
    </Badge>
  );
};

export default function AdminListings() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteConfirmDialog, setDeleteConfirmDialog] = useState(false);
  const [viewDetailsDialog, setViewDetailsDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [updatingType, setUpdatingType] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await admin.getProducts();
      const data = Array.isArray(response.data) ? response.data : (response.data?.products || response.data?.data || []);
      setProducts(data);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      (product.brand || "").toLowerCase().includes(search.toLowerCase()) ||
      (product.category || "").toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    const matchesType = typeFilter === "all" || product.adType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const totalCount = products.length;
  const featuredCount = products.filter((p) => p.adType === "featured").length;
  const boostedCount = products.filter((p) => p.adType === "boosted").length;
  const premiumCount = products.filter((p) => p.adType === "premium").length;

  const handleChangeAdType = async (product: Product, newType: "normal" | "featured" | "boosted" | "premium") => {
    try {
      setUpdatingType(product._id);
      await admin.updateProduct(product._id, {
        adType: newType,
        isFeatured: newType === "featured",
        isBoosted: newType === "boosted",
        isPremium: newType === "premium",
      });
      setProducts((prev) =>
        prev.map((p) =>
          p._id === product._id
            ? { ...p, adType: newType, isFeatured: newType === "featured", isBoosted: newType === "boosted", isPremium: newType === "premium" }
            : p
        )
      );
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update ad type");
    } finally {
      setUpdatingType(null);
    }
  };

  const handleDeleteProduct = (product: Product) => {
    setSelectedProduct(product);
    setDeleteConfirmDialog(true);
  };

  const confirmDelete = async () => {
    if (!selectedProduct) return;
    try {
      setDeleting(true);
      await admin.deleteProduct(selectedProduct._id);
      setProducts((prev) => prev.filter((p) => p._id !== selectedProduct._id));
      setDeleteConfirmDialog(false);
      setSelectedProduct(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setViewDetailsDialog(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-spinner">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <span className="ml-2 text-muted-foreground">Loading products...</span>
      </div>
    );
  }

  if (error && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-state">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <p className="text-destructive font-medium">{error}</p>
        <Button onClick={fetchProducts} data-testid="button-retry">Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-page-title">Product Management</h1>
          <p className="text-muted-foreground">Manage all products and their ad types</p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm" data-testid="text-error-banner">
          {error}
          <Button variant="ghost" size="sm" className="ml-2" onClick={() => setError(null)}>Dismiss</Button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-total-count">{totalCount}</p>
                <p className="text-xs text-muted-foreground">Total Products</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Star className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-featured-count">{featuredCount}</p>
                <p className="text-xs text-muted-foreground">Featured</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-boosted-count">{boostedCount}</p>
                <p className="text-xs text-muted-foreground">Boosted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-premium-count">{premiumCount}</p>
                <p className="text-xs text-muted-foreground">Premium</p>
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
                placeholder="Search by name, brand, or category..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search"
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
                <SelectItem value="draft">Draft</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40" data-testid="select-type-filter">
                <SelectValue placeholder="Ad Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="boosted">Boosted</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-muted-foreground" data-testid="text-empty-state">
          <Package className="h-12 w-12 mb-2" />
          <p className="font-medium">No products found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredProducts.map((product) => (
            <Card key={product._id} data-testid={`card-product-${product._id}`}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-md"
                    data-testid={`img-product-${product._id}`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold truncate" data-testid={`text-name-${product._id}`}>{product.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {product.brand && <>{product.brand} &middot; </>}
                          {product.category}
                          {product.subcategory && ` > ${product.subcategory}`}
                          {product.mainCategory && <> &middot; <span className="capitalize">{product.mainCategory}</span></>}
                        </p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        {getAdTypeBadge(product.adType)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="font-bold text-primary" data-testid={`text-price-${product._id}`}>{formatPrice(product.price)}</span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                      {getStatusBadge(product.status)}
                      {product.stock !== undefined && (
                        <Badge variant="outline" className="text-xs">Stock: {product.stock}</Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                      {product.rating > 0 && <span>Rating: {product.rating}/5</span>}
                      {product.reviews > 0 && <span>{product.reviews} reviews</span>}
                      {product.deliveryDays > 0 && <span>{product.deliveryDays} day delivery</span>}
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon" data-testid={`button-actions-${product._id}`} disabled={updatingType === product._id}>
                          {updatingType === product._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreVertical className="h-4 w-4" />}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(product)} data-testid={`button-view-${product._id}`}>
                          <Eye className="h-4 w-4 mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleChangeAdType(product, "normal")} disabled={product.adType === "normal"}>
                          <Package className="h-4 w-4 mr-2" /> Set Normal
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeAdType(product, "featured")} disabled={product.adType === "featured"}>
                          <Star className="h-4 w-4 mr-2" /> Set Featured
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeAdType(product, "boosted")} disabled={product.adType === "boosted"}>
                          <TrendingUp className="h-4 w-4 mr-2" /> Set Boosted
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeAdType(product, "premium")} disabled={product.adType === "premium"}>
                          <Trophy className="h-4 w-4 mr-2" /> Set Premium
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteProduct(product)} data-testid={`button-delete-${product._id}`}>
                          <Trash2 className="h-4 w-4 mr-2" /> Delete Product
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={viewDetailsDialog} onOpenChange={setViewDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="flex gap-4">
                <img
                  src={selectedProduct.image || "/placeholder.svg"}
                  alt={selectedProduct.name}
                  className="w-32 h-32 rounded-md object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{selectedProduct.name}</h3>
                  {selectedProduct.brand && <p className="text-sm text-muted-foreground">{selectedProduct.brand}</p>}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {getStatusBadge(selectedProduct.status)}
                    {getAdTypeBadge(selectedProduct.adType)}
                  </div>
                  <p className="font-bold text-primary text-xl mt-2">{formatPrice(selectedProduct.price)}</p>
                  {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                    <p className="text-sm text-muted-foreground line-through">{formatPrice(selectedProduct.originalPrice)}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Category</p>
                  <p className="font-medium">{selectedProduct.category || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Subcategory</p>
                  <p className="font-medium">{selectedProduct.subcategory || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Main Category</p>
                  <p className="font-medium capitalize">{selectedProduct.mainCategory || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Stock</p>
                  <p className="font-medium">{selectedProduct.stock}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Sizes</p>
                  <p className="font-medium">{selectedProduct.sizes?.join(", ") || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Colors</p>
                  <p className="font-medium">{selectedProduct.colors?.join(", ") || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Rating</p>
                  <p className="font-medium">{selectedProduct.rating}/5 ({selectedProduct.reviews} reviews)</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Delivery</p>
                  <p className="font-medium">{selectedProduct.deliveryDays} days</p>
                </div>
                {selectedProduct.material && (
                  <div>
                    <p className="text-muted-foreground">Material</p>
                    <p className="font-medium">{selectedProduct.material}</p>
                  </div>
                )}
                {selectedProduct.measurementType && selectedProduct.measurementType !== "normal" && (
                  <div>
                    <p className="text-muted-foreground">Measurement</p>
                    <p className="font-medium">
                      {selectedProduct.measurementType === "metre" ? "Metre" : "Weight"}: {selectedProduct.measurementValue}
                    </p>
                  </div>
                )}
              </div>

              {selectedProduct.description && (
                <div>
                  <p className="text-muted-foreground text-sm">Description</p>
                  <p className="text-sm">{selectedProduct.description}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={deleteConfirmDialog} onOpenChange={setDeleteConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <p>Are you sure you want to delete "<strong>{selectedProduct.name}</strong>"?</p>
              <p className="text-sm text-muted-foreground">
                This will permanently remove the product. This action cannot be undone.
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteConfirmDialog(false)} disabled={deleting} data-testid="button-cancel-delete">
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDelete} disabled={deleting} data-testid="button-confirm-delete">
                  {deleting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Trash2 className="h-4 w-4 mr-2" />}
                  Delete Permanently
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
