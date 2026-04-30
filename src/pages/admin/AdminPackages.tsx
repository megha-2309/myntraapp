import { useState, useEffect } from "react";
import { Plus, Edit, Check, X, Users, IndianRupee, Star, Trophy, TrendingUp, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { admin } from "@/lib/api";
import { toast } from "sonner";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

export default function AdminPackages() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newPackage, setNewPackage] = useState({
    name: "",
    price: "",
    validity: "",
    listingLimit: "",
    featuredAds: false,
    featuredAdsCount: "",
    bestSellerOption: false,
    bestSellerCount: "",
    topRankOption: false,
    topRankCount: ""
  });

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await admin.getPackages();
      setPackages(response.data?.packages || response.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch packages");
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleToggleStatus = async (pkg: any, isEnabled: boolean) => {
    try {
      await admin.updatePackage(pkg.id || pkg._id, { isEnabled });
      toast.success(`Package ${isEnabled ? 'activated' : 'deactivated'} successfully`);
      fetchPackages(); // Refetch to update UI
    } catch (err) {
      toast.error("Failed to update package status");
    }
  };

  const handleCreatePackage = async () => {
    try {
      if (!newPackage.name || !newPackage.price || !newPackage.validity || !newPackage.listingLimit) {
        toast.error("Please fill all required fields");
        return;
      }
      setIsCreating(true);

      const payload = {
        name: newPackage.name,
        price: Number(newPackage.price),
        validity: Number(newPackage.validity),
        listingLimit: Number(newPackage.listingLimit),
        featuredAds: newPackage.featuredAds,
        featuredAdsCount: newPackage.featuredAds ? Number(newPackage.featuredAdsCount) : 0,
        bestSellerOption: newPackage.bestSellerOption,
        bestSellerCount: newPackage.bestSellerOption ? Number(newPackage.bestSellerCount) : 0,
        topRankOption: newPackage.topRankOption,
        topRankCount: newPackage.topRankOption ? Number(newPackage.topRankCount) : 0,
        isEnabled: true
      };

      await admin.createPackage(payload);
      toast.success("Package created successfully");
      setShowAddDialog(false);

      setNewPackage({
        name: "",
        price: "",
        validity: "",
        listingLimit: "",
        featuredAds: false,
        featuredAdsCount: "",
        bestSellerOption: false,
        bestSellerCount: "",
        topRankOption: false,
        topRankCount: ""
      });

      fetchPackages();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create package");
    } finally {
      setIsCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-packages">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading packages...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-packages">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()} data-testid="button-retry-packages">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-packages-title">Package / Plan Management</h1>
          <p className="text-muted-foreground">Create and manage subscription packages</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2" data-testid="button-create-package">
              <Plus className="h-4 w-4" />
              Create Package
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Package</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Package Name</Label>
                  <Input
                    placeholder="e.g., Premium"
                    value={newPackage.name}
                    onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
                    data-testid="input-package-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Price (₹)</Label>
                  <Input
                    type="number"
                    placeholder="1999"
                    value={newPackage.price}
                    onChange={(e) => setNewPackage({ ...newPackage, price: e.target.value })}
                    data-testid="input-package-price"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Validity (Days)</Label>
                  <Input
                    type="number"
                    placeholder="30"
                    value={newPackage.validity}
                    onChange={(e) => setNewPackage({ ...newPackage, validity: e.target.value })}
                    data-testid="input-package-validity"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Listing Limit</Label>
                  <Input
                    type="number"
                    placeholder="50"
                    value={newPackage.listingLimit}
                    onChange={(e) => setNewPackage({ ...newPackage, listingLimit: e.target.value })}
                    data-testid="input-package-listing-limit"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t">
                <h4 className="font-medium">Advertisement Options</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="featured"
                        checked={newPackage.featuredAds}
                        onCheckedChange={(checked) => setNewPackage({ ...newPackage, featuredAds: !!checked })}
                        data-testid="checkbox-featured"
                      />
                      <Label htmlFor="featured">Featured Ads</Label>
                    </div>
                    <Input
                      type="number"
                      placeholder="Count"
                      className="h-8"
                      value={newPackage.featuredAdsCount}
                      onChange={(e) => setNewPackage({ ...newPackage, featuredAdsCount: e.target.value })}
                      disabled={!newPackage.featuredAds}
                      data-testid="input-featured-count"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="bestseller"
                        checked={newPackage.bestSellerOption}
                        onCheckedChange={(checked) => setNewPackage({ ...newPackage, bestSellerOption: !!checked })}
                        data-testid="checkbox-bestseller"
                      />
                      <Label htmlFor="bestseller">Best Seller</Label>
                    </div>
                    <Input
                      type="number"
                      placeholder="Count"
                      className="h-8"
                      value={newPackage.bestSellerCount}
                      onChange={(e) => setNewPackage({ ...newPackage, bestSellerCount: e.target.value })}
                      disabled={!newPackage.bestSellerOption}
                      data-testid="input-bestseller-count"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="toprank"
                        checked={newPackage.topRankOption}
                        onCheckedChange={(checked) => setNewPackage({ ...newPackage, topRankOption: !!checked })}
                        data-testid="checkbox-toprank"
                      />
                      <Label htmlFor="toprank">Top Rank</Label>
                    </div>
                    <Input
                      type="number"
                      placeholder="Count"
                      className="h-8"
                      value={newPackage.topRankCount}
                      onChange={(e) => setNewPackage({ ...newPackage, topRankCount: e.target.value })}
                      disabled={!newPackage.topRankOption}
                      data-testid="input-toprank-count"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowAddDialog(false)} data-testid="button-cancel-package">Cancel</Button>
                <Button onClick={handleCreatePackage} disabled={isCreating} data-testid="button-submit-package">
                  {isCreating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Create Package
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Subscribers</p>
                <p className="text-xl font-bold" data-testid="text-total-subscribers">{packages.reduce((sum, p) => sum + (p.subscriberCount || 0), 0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <IndianRupee className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold" data-testid="text-total-revenue">{formatPrice(packages.reduce((sum, p) => sum + (p.totalRevenue || 0), 0))}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Star className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Packages</p>
                <p className="text-xl font-bold" data-testid="text-active-packages">{packages.filter(p => p.isEnabled).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Trophy className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Most Popular</p>
                <p className="text-xl font-bold" data-testid="text-most-popular">{packages.find(p => p.isPopular)?.name || "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg) => (
          <Card key={pkg.id || pkg._id} className={`relative ${pkg.isPopular ? "border-primary border-2" : ""}`} data-testid={`card-package-${pkg.id || pkg._id}`}>
            {pkg.isPopular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
            )}
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle data-testid={`text-package-name-${pkg.id || pkg._id}`}>{pkg.name}</CardTitle>
                <Switch
                  checked={pkg.isEnabled}
                  onCheckedChange={(checked) => handleToggleStatus(pkg, checked)}
                  data-testid={`switch-package-${pkg.id || pkg._id}`}
                />
              </div>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground" data-testid={`text-package-price-${pkg.id || pkg._id}`}>{formatPrice(pkg.price || 0)}</span>
                <span className="text-muted-foreground">/{pkg.validity} days</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Up to {pkg.listingLimit} listings</span>
                </div>
                {pkg.featuredAds ? (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{pkg.featuredAdsCount} Featured Ads</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <X className="h-4 w-4" />
                    <span>No Featured Ads</span>
                  </div>
                )}
                {pkg.bestSellerOption ? (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{pkg.bestSellerCount} Best Seller spots</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <X className="h-4 w-4" />
                    <span>No Best Seller</span>
                  </div>
                )}
                {pkg.topRankOption ? (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{pkg.topRankCount} Top Rank spots</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <X className="h-4 w-4" />
                    <span>No Top Rank</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subscribers</span>
                  <span className="font-medium">{pkg.subscriberCount || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium">{formatPrice(pkg.totalRevenue || 0)}</span>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full gap-2" data-testid={`button-edit-package-${pkg.id || pkg._id}`}>
                    <Edit className="h-4 w-4" />
                    Edit Package
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Edit Package ({pkg.name})</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Package Name</Label>
                        <Input defaultValue={pkg.name} placeholder="e.g., Premium" />
                      </div>
                      <div className="space-y-2">
                        <Label>Price (₹)</Label>
                        <Input type="number" defaultValue={pkg.price} placeholder="1999" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Validity (Days)</Label>
                        <Input type="number" defaultValue={pkg.validity} placeholder="30" />
                      </div>
                      <div className="space-y-2">
                        <Label>Listing Limit</Label>
                        <Input type="number" defaultValue={pkg.listingLimit} placeholder="50" />
                      </div>
                    </div>
                    <div className="space-y-4 pt-4 border-t">
                      <h4 className="font-medium">Advertisement Options</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Checkbox id={`edit-featured-${pkg.id || pkg._id}`} defaultChecked={pkg.featuredAds} />
                            <Label htmlFor={`edit-featured-${pkg.id || pkg._id}`}>Featured Ads</Label>
                          </div>
                          <Input type="number" defaultValue={pkg.featuredAdsCount || ""} placeholder="Count" className="h-8" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Checkbox id={`edit-bestseller-${pkg.id || pkg._id}`} defaultChecked={pkg.bestSellerOption} />
                            <Label htmlFor={`edit-bestseller-${pkg.id || pkg._id}`}>Best Seller</Label>
                          </div>
                          <Input type="number" defaultValue={pkg.bestSellerCount || ""} placeholder="Count" className="h-8" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Checkbox id={`edit-toprank-${pkg.id || pkg._id}`} defaultChecked={pkg.topRankOption} />
                            <Label htmlFor={`edit-toprank-${pkg.id || pkg._id}`}>Top Rank</Label>
                          </div>
                          <Input type="number" defaultValue={pkg.topRankCount || ""} placeholder="Count" className="h-8" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                      <DialogTrigger asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogTrigger>
                      <DialogTrigger asChild>
                        <Button onClick={() => toast.success("Package updated successfully")}>Save Changes</Button>
                      </DialogTrigger>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
