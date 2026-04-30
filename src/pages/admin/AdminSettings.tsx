import { useState, useEffect } from "react";
import { Save, Percent, CreditCard, Smartphone, Building, Wallet, Clock, ListChecks, Key } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { admin } from "@/lib/api";

export default function AdminSettings() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    defaultListingDuration: 30,
    maxListingsPerUser: 100,
    featuredPriority: 1,
    bestSellerPriority: 2,
    topRankPriority: 3,
    upiEnabled: true,
    cardEnabled: true,
    netBankingEnabled: true,
    walletEnabled: true,
    razorpayKey: "",
    razorpaySecret: "",
    promoBannerEnabled: true,
    promoBannerText: "FLAT",
    promoBannerAmount: "₹400 OFF",
    promoBannerCode: "MYNTRA400",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await admin.getSettings();
      const dbSettings = res.data;
      const updatedSettings = { ...settings };
      dbSettings.forEach((s: any) => {
        if (s.key in updatedSettings) {
          (updatedSettings as any)[s.key] = s.value;
        }
      });
      setSettings(updatedSettings);
    } catch (error) {
      console.error("Failed to load settings", error);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      // Iterate through settings and save them
      for (const key in settings) {
        await admin.updateSetting(key, (settings as any)[key]);
      }
      toast.success("Settings saved successfully!");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Configure platform settings</p>
      </div>

      <div className="grid gap-6">
        {/* Listing Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListChecks className="h-5 w-5" />
              Listing Settings
            </CardTitle>
            <CardDescription>Configure default listing duration and limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Default Listing Duration (Days)</Label>
                <Input
                  type="number"
                  value={settings.defaultListingDuration}
                  onChange={(e) => setSettings({ ...settings, defaultListingDuration: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">How long listings stay active by default</p>
              </div>
              <div className="space-y-2">
                <Label>Max Listings per User (Free)</Label>
                <Input
                  type="number"
                  value={settings.maxListingsPerUser}
                  onChange={(e) => setSettings({ ...settings, maxListingsPerUser: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">Without any package subscription</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Priority Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Package Priority Rules
            </CardTitle>
            <CardDescription>Set display priority for advertisement sections</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Featured Ads Priority</Label>
                <Input
                  type="number"
                  value={settings.featuredPriority}
                  onChange={(e) => setSettings({ ...settings, featuredPriority: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">Lower = Higher priority</p>
              </div>
              <div className="space-y-2">
                <Label>Best Seller Priority</Label>
                <Input
                  type="number"
                  value={settings.bestSellerPriority}
                  onChange={(e) => setSettings({ ...settings, bestSellerPriority: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">Lower = Higher priority</p>
              </div>
              <div className="space-y-2">
                <Label>Top Rank Priority</Label>
                <Input
                  type="number"
                  value={settings.topRankPriority}
                  onChange={(e) => setSettings({ ...settings, topRankPriority: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">Lower = Higher priority</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Gateway Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Gateway Settings
            </CardTitle>
            <CardDescription>Enable or disable payment methods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="font-medium">UPI Payments</p>
                  <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                </div>
              </div>
              <Switch
                checked={settings.upiEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, upiEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium">Card Payments</p>
                  <p className="text-xs text-muted-foreground">Credit & Debit Cards</p>
                </div>
              </div>
              <Switch
                checked={settings.cardEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, cardEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Building className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium">Net Banking</p>
                  <p className="text-xs text-muted-foreground">All major banks</p>
                </div>
              </div>
              <Switch
                checked={settings.netBankingEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, netBankingEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Wallet className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">Wallet Payments</p>
                  <p className="text-xs text-muted-foreground">Pay using wallet balance</p>
                </div>
              </div>
              <Switch
                checked={settings.walletEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, walletEnabled: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Razorpay Integration Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Razorpay API Keys
            </CardTitle>
            <CardDescription>Configure Razorpay for Real Online Payments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Razorpay Key ID</Label>
                <Input
                  type="text"
                  placeholder="rzp_test_..."
                  value={settings.razorpayKey}
                  onChange={(e) => setSettings({ ...settings, razorpayKey: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Razorpay Key Secret</Label>
                <Input
                  type="password"
                  placeholder="Type secret here..."
                  value={settings.razorpaySecret}
                  onChange={(e) => setSettings({ ...settings, razorpaySecret: e.target.value })}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              You can get these keys from the Razorpay Dashboard. Do not share your secret key with anyone.
              Once added, the Checkout page will display the real Razorpay payment window!
            </p>
          </CardContent>
        </Card>

        {/* Promo Banner Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-megaphone"><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg>
              Promo Banner Settings
            </CardTitle>
            <CardDescription>Configure the red banner displayed at the top of the homepage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-destructive flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-white"></div>
                </div>
                <div>
                  <p className="font-medium">Show Promo Banner</p>
                  <p className="text-xs text-muted-foreground">Toggle visibility on the homepage</p>
                </div>
              </div>
              <Switch
                checked={settings.promoBannerEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, promoBannerEnabled: checked })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="space-y-2">
                <Label>Prefix Text (e.g. FLAT)</Label>
                <Input
                  type="text"
                  placeholder="FLAT"
                  value={settings.promoBannerText}
                  onChange={(e) => setSettings({ ...settings, promoBannerText: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Amount/Offer (e.g. ₹400 OFF)</Label>
                <Input
                  type="text"
                  placeholder="₹400 OFF"
                  value={settings.promoBannerAmount}
                  onChange={(e) => setSettings({ ...settings, promoBannerAmount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Coupon Code</Label>
                <Input
                  type="text"
                  placeholder="MYNTRA400"
                  value={settings.promoBannerCode}
                  onChange={(e) => setSettings({ ...settings, promoBannerCode: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={loading} className="gap-2">
            <Save className="h-4 w-4" />
            {loading ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>
    </div>
  );
}
