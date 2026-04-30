import { useState, useEffect } from "react";
import { Star, Trophy, TrendingUp, Eye, MousePointer, ArrowUpDown, Pause, Play, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { admin } from "@/lib/api";

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const getTypeBadge = (type: string) => {
  const config: Record<string, { icon: React.ElementType; color: string; label: string }> = {
    featured: { icon: Star, color: "text-yellow-600 border-yellow-600", label: "Featured" },
    bestseller: { icon: Trophy, color: "text-orange-600 border-orange-600", label: "Best Seller" },
    toprank: { icon: TrendingUp, color: "text-green-600 border-green-600", label: "Top Rank" },
  };
  const { icon: Icon, color, label } = config[type] || config.featured;
  return (
    <Badge variant="outline" className={`gap-1 ${color}`}>
      <Icon className="h-3 w-3" /> {label}
    </Badge>
  );
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive"> = {
    active: "default",
    paused: "secondary",
    expired: "destructive",
  };
  return <Badge variant={variants[status] || "secondary"}>{status}</Badge>;
};

export default function AdminAdvertisements() {
  const [activeTab, setActiveTab] = useState("all");
  const [advertisements, setAdvertisements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isPriorityDialogOpen, setIsPriorityDialogOpen] = useState(false);
  const [selectedAdForPriority, setSelectedAdForPriority] = useState<any>(null);
  const [newPriority, setNewPriority] = useState<string>("");

  useEffect(() => {
    const fetchAdvertisements = async () => {
      try {
        setLoading(true);
        const response = await admin.getAdvertisements();
        setAdvertisements(response.data?.data || response.data || []);
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load advertisements");
        setAdvertisements([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAdvertisements();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-testid="loading-advertisements">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading advertisements...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4" data-testid="error-advertisements">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => window.location.reload()} data-testid="button-retry-advertisements">Retry</Button>
      </div>
    );
  }

  const handleToggleStatus = async (ad: any) => {
    const newStatus = ad.status === "active" ? "paused" : "active";
    try {
      await admin.updateAdvertisement(ad._id || ad.id, { status: newStatus });
      setAdvertisements(advertisements.map(a =>
        (a._id || a.id) === (ad._id || ad.id) ? { ...a, status: newStatus } : a
      ));
      toast.success(`Advertisement ${newStatus === "active" ? "activated" : "paused"} successfully`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  const openPriorityDialog = (ad: any) => {
    setSelectedAdForPriority(ad);
    setNewPriority(ad.priority?.toString() || "");
    setIsPriorityDialogOpen(true);
  };

  const handleSavePriority = async () => {
    if (!selectedAdForPriority) return;

    const newPriorityNum = parseInt(newPriority);
    if (isNaN(newPriorityNum)) {
      toast.error("Invalid priority number");
      return;
    }

    try {
      await admin.updateAdvertisement(selectedAdForPriority._id || selectedAdForPriority.id, { priority: newPriorityNum });
      setAdvertisements(advertisements.map(a =>
        (a._id || a.id) === (selectedAdForPriority._id || selectedAdForPriority.id) ? { ...a, priority: newPriorityNum } : a
      ));
      toast.success("Priority updated successfully");
      setIsPriorityDialogOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update priority");
    }
  };

  const filteredAds = (activeTab === "all"
    ? advertisements
    : advertisements.filter(ad => ad.type === activeTab))
    .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999));

  const stats = {
    featured: advertisements.filter(a => a.type === "featured" && a.status === "active").length,
    bestseller: advertisements.filter(a => a.type === "bestseller" && a.status === "active").length,
    toprank: advertisements.filter(a => a.type === "toprank" && a.status === "active").length,
    totalImpressions: advertisements.reduce((sum, a) => sum + (a.impressions || 0), 0),
    totalClicks: advertisements.reduce((sum, a) => sum + (a.clicks || 0), 0),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-advertisements-title">Advertisement Sections Control</h1>
        <p className="text-muted-foreground">Manage Featured Ads, Best Sellers, and Top Rank listings</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold" data-testid="text-featured-count">{stats.featured}</p>
            <p className="text-xs text-muted-foreground">Featured Ads</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Trophy className="h-6 w-6 text-orange-500 mx-auto mb-2" />
            <p className="text-2xl font-bold" data-testid="text-bestseller-count">{stats.bestseller}</p>
            <p className="text-xs text-muted-foreground">Best Sellers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold" data-testid="text-toprank-count">{stats.toprank}</p>
            <p className="text-xs text-muted-foreground">Top Rank</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Eye className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold" data-testid="text-impressions-total">{(stats.totalImpressions / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Impressions</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <MousePointer className="h-6 w-6 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-bold" data-testid="text-clicks-total">{(stats.totalClicks / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Clicks</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all-ads">All Ads</TabsTrigger>
          <TabsTrigger value="featured" data-testid="tab-featured">Featured</TabsTrigger>
          <TabsTrigger value="bestseller" data-testid="tab-bestseller">Best Sellers</TabsTrigger>
          <TabsTrigger value="toprank" data-testid="tab-toprank">Top Rank</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Advertisement Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAds.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8" data-testid="text-no-ads">No advertisements found</p>
                ) : (
                  filteredAds.map((ad) => (
                    <div key={ad._id || ad.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg" data-testid={`card-ad-${ad._id || ad.id}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h4 className="font-medium">{ad.listingTitle}</h4>
                          {getTypeBadge(ad.type)}
                          {getStatusBadge(ad.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          by {ad.userName} • Priority: #{ad.priority}
                        </p>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium">{(ad.impressions || 0).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Impressions</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">{(ad.clicks || 0).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Clicks</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">{ad.ctr || 0}%</p>
                          <p className="text-xs text-muted-foreground">CTR</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon" onClick={() => openPriorityDialog(ad)} data-testid={`button-reorder-${ad._id || ad.id}`}>
                            <ArrowUpDown className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon" onClick={() => handleToggleStatus(ad)} data-testid={`button-toggle-${ad._id || ad.id}`}>
                            {ad.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isPriorityDialogOpen} onOpenChange={setIsPriorityDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Priority</DialogTitle>
            <DialogDescription>
              Set the display priority for this advertisement. Lower numbers appear first.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="priority" className="text-right">
                Priority
              </Label>
              <Input
                id="priority"
                type="number"
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPriorityDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSavePriority}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
