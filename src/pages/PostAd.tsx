import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Upload, ArrowRight, ArrowLeft, Star, Zap, Crown, Package, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { admin, user } from "@/lib/api";

type Step = "details" | "package" | "payment";

interface MicroCategory {
  _id: string;
  name: string;
}

interface SubCategory {
  _id: string;
  name: string;
  microCategories: MicroCategory[];
}

interface Category {
  _id: string;
  name: string;
  subCategories: SubCategory[];
}

interface AdPackage {
  _id: string;
  name: string;
  price: number;
  validity?: number;
  validityDays?: number;
  listingLimit?: number;
  adType?: string;
  features?: string[];
  isPopular?: boolean;
}

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};


const PostAd = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>("details");
  const [selectedPackage, setSelectedPackage] = useState<AdPackage | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const [categories, setCategories] = useState<Category[]>([]);
  const [packages, setPackages] = useState<AdPackage[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingPackages, setLoadingPackages] = useState(true);

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    subcategory: "",
    microCategory: "",
    price: "",
    size: "",
    color: "",
    material: "",
    stock: "",
    description: "",
    images: [] as string[],
    measurementType: "normal",
    measurementValue: "",
  });

  useEffect(() => {
    admin.getCategories()
      .then(res => {
        const data = res.data;
        setCategories(Array.isArray(data) ? data : data.categories || data.data || []);
      })
      .catch(() => toast.error("Failed to load categories"))
      .finally(() => setLoadingCategories(false));

    admin.getPackages()
      .then(res => {
        const data = res.data;
        setPackages(Array.isArray(data) ? data : data.packages || data.data || []);
      })
      .catch(() => toast.error("Failed to load packages"))
      .finally(() => setLoadingPackages(false));
  }, []);

  const getSubcategories = () => {
    const category = categories.find(c => c.name === selectedCategory);
    return category?.subCategories || [];
  };

  const getMicroCategories = () => {
    const category = categories.find(c => c.name === selectedCategory);
    const subcategory = category?.subCategories.find(s => s.name === selectedSubcategory);
    return subcategory?.microCategories || [];
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setFormData(prev => ({ ...prev, category: value, subcategory: "", microCategory: "" }));
    setSelectedSubcategory("");
  };

  const handleSubcategoryChange = (value: string) => {
    setSelectedSubcategory(value);
    setFormData(prev => ({ ...prev, subcategory: value, microCategory: "" }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({ ...prev, images: [...prev.images, base64String] }));
        toast.success("Image uploaded successfully!");
      };
      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleNextStep = async () => {
    if (currentStep === "details") {
      if (!formData.itemName || !formData.category || !formData.price) {
        toast.error("Please fill all required fields");
        return;
      }

      const token = localStorage.getItem('token');
      const currentUserStr = localStorage.getItem('user');
      const currentUser = currentUserStr ? JSON.parse(currentUserStr) : {};

      if (!token || !currentUser._id) {
        toast.error("Please login or sign up to continue post ad");
        navigate("/login");
        return;
      }

      if (currentUser.isSellerActive) {
        toast.success("Active plan detected! Processing your ad directly...");

        const getMainCategory = (): string => {
          const lowerCategory = selectedCategory.toLowerCase();
          if (lowerCategory.includes("men") && !lowerCategory.includes("women")) return "men";
          if (lowerCategory.includes("women")) return "women";
          if (lowerCategory.includes("kid")) return "kids";
          if (lowerCategory.includes("home")) return "home";
          if (lowerCategory.includes("beauty")) return "beauty";
          if (lowerCategory.includes("gadget") || lowerCategory.includes("electronic")) return "gadgets";
          return "men";
        };

        const productData = {
          name: formData.itemName,
          description: formData.description,
          price: parseInt(formData.price) || 0,
          category: selectedCategory,
          subcategory: selectedSubcategory,
          mainCategory: getMainCategory(),
          image: formData.images[0] || "",
          images: formData.images,
          sizes: formData.size ? formData.size.split(",").map(s => s.trim()).filter(Boolean) : [],
          colors: formData.color ? formData.color.split(",").map(c => c.trim()).filter(Boolean) : [],
          material: formData.material,
          stock: parseInt(formData.stock) || 0,
          measurementType: formData.measurementType,
          measurementValue: formData.measurementValue,
          adType: "normal",
          packageName: currentUser.sellerPlan || "active_plan",
          sellerId: currentUser._id || currentUser.id,
        };

        setSubmitting(true);
        try {
          await user.createSellerProduct(productData);
          toast.success("Ad posted successfully using your active plan!");
          navigate("/user-dashboard");
        } catch (err: any) {
          toast.error(err?.response?.data?.message || "Failed to post ad.");
        } finally {
          setSubmitting(false);
        }
        return;
      }

      setCurrentStep("package");
    } else if (currentStep === "package") {
      if (!selectedPackage) {
        toast.error("Please select a package");
        return;
      }
      setCurrentStep("payment");
    }
  };

  const handlePreviousStep = () => {
    if (currentStep === "package") setCurrentStep("details");
    if (currentStep === "payment") setCurrentStep("package");
  };

  const handlePayment = async () => {
    if (!selectedPackage) return;

    const getMainCategory = () => {
      const lowerCategory = selectedCategory.toLowerCase();
      if (lowerCategory.includes("women")) return "women";
      if (lowerCategory.includes("men")) return "men";
      if (lowerCategory.includes("kid")) return "kids";
      if (lowerCategory.includes("home")) return "home";
      return "women"; // Default to women as it's the primary category
    };

    const currentUserStr = localStorage.getItem('user');
    if (!currentUserStr) {
      toast.error("Please login to post your ad.");
      navigate("/login");
      return;
    }
    const currentUser = JSON.parse(currentUserStr);

    const productData = {
      name: formData.itemName,
      description: formData.description,
      price: parseInt(formData.price) || 0,
      category: selectedCategory,
      subcategory: selectedSubcategory,
      mainCategory: getMainCategory(),
      image: formData.images[0] || "",
      images: formData.images,
      sizes: formData.size ? formData.size.split(",").map(s => s.trim()).filter(Boolean) : [],
      colors: formData.color ? formData.color.split(",").map(c => c.trim()).filter(Boolean) : [],
      material: formData.material,
      stock: parseInt(formData.stock) || 0,
      measurementType: formData.measurementType,
      measurementValue: formData.measurementValue,
      adType: selectedPackage.adType || "normal",
      packageName: selectedPackage.name,
      sellerId: currentUser._id || currentUser.id,
    };

    if (selectedPackage.price > 0 && paymentMethod !== "Free") {
      const res = await loadRazorpayScript();
      if (!res) {
        toast.error("Razorpay SDK failed to load. Are you online?");
        return;
      }

      setSubmitting(true);
      try {
        const keyRes = await user.getRazorpayKey();
        if (!keyRes.data.key) {
          toast.error("Contact admin to add Razorpay Key in settings.");
          setSubmitting(false);
          return;
        }

        const rzpOrderRes = await user.createRazorpayOrder(selectedPackage.price);
        if (!rzpOrderRes.data || !rzpOrderRes.data.id) {
          toast.error("Server error. Please try again.");
          setSubmitting(false);
          return;
        }

        const paymentObject = new (window as any).Razorpay({
          key: keyRes.data.key,
          amount: rzpOrderRes.data.amount,
          currency: rzpOrderRes.data.currency,
          name: "Myntra Ads",
          description: `Payment for ${selectedPackage.name}`,
          order_id: rzpOrderRes.data.id,
          handler: async function (response: any) {
            try {
              await user.verifyRazorpayPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });

              // Apply the user to the package first
              try {
                await user.purchasePlan({ userId: currentUser._id || currentUser.id, packageId: selectedPackage._id });
                const updatedUser = { ...currentUser, isSellerActive: true, sellerPlan: selectedPackage.name, role: 'seller' };
                localStorage.setItem('user', JSON.stringify(updatedUser));

                await user.createSellerProduct(productData);
              } catch (purchaseErr: any) {
                // If special seller product creation fails, try generic product creation
                await user.createProduct(productData);
              }

              toast.success("Payment successful! Your ad is posted.");
              navigate("/user-dashboard");
            } catch (err: any) {
              toast.error(err.response?.data?.error || "Payment verification failed.");
            }
          },
          theme: { color: "#fb2c86" },
        });

        paymentObject.on('payment.failed', function () {
          toast.error("Payment Failed. Try again.");
        });
        paymentObject.open();
      } catch (err: any) {
        toast.error(err.response?.data?.error || "Failed to initiate payment");
      } finally {
        setSubmitting(false);
      }
    } else {
      setSubmitting(true);
      try {
        if (selectedPackage && selectedPackage.price === 0) {
          await user.purchasePlan({ userId: currentUser._id || currentUser.id, packageId: selectedPackage._id });
          const updatedUser = { ...currentUser, isSellerActive: true, sellerPlan: selectedPackage.name, role: 'seller' };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          await user.createSellerProduct(productData);
        } else {
          await user.createProduct(productData);
        }
        toast.success("Ad posted successfully!");
        navigate("/user-dashboard");
      } catch (err: any) {
        console.error("Ad posting failed:", err.response?.data || err.message);
        toast.error(err.response?.data?.error || err.response?.data?.message || "Failed to post your ad. Please try again.");
      } finally {
        setSubmitting(false);
      }
    }
  };

  const getPackageIcon = (adType: string) => {
    switch (adType) {
      case "featured": return <Star className="w-5 h-5" />;
      case "boosted": return <Zap className="w-5 h-5" />;
      case "premium": return <Crown className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  const steps = [
    { key: "details", label: "Ad Details", number: 1 },
    { key: "package", label: "Select Package", number: 2 },
    { key: "payment", label: "Payment", number: 3 },
  ];

  const getPackageValidity = (pkg: AdPackage) => pkg.validityDays || pkg.validity || 0;

  return (
    <MobileLayout>
      <Header variant="back" title="Post Your Ad" showSearch={false} />

      <div className="px-4 pb-24">
        <div className="flex items-center justify-between mb-6 mt-4">
          {steps.map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                currentStep === step.key
                  ? "bg-primary text-primary-foreground"
                  : steps.findIndex(s => s.key === currentStep) > index
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              )}>
                {steps.findIndex(s => s.key === currentStep) > index ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step.number
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={cn(
                  "w-12 h-0.5 mx-2",
                  steps.findIndex(s => s.key === currentStep) > index
                    ? "bg-primary"
                    : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        {currentStep === "details" && (
          <div className="space-y-4 animate-fade-in">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Ad Details</CardTitle>
                <CardDescription>Fill in your product information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="itemName">Item Name *</Label>
                  <Input
                    id="itemName"
                    data-testid="input-item-name"
                    placeholder="Enter item name"
                    value={formData.itemName}
                    onChange={(e) => handleInputChange("itemName", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Category *</Label>
                  {loadingCategories ? (
                    <div className="flex items-center gap-2 py-2 text-sm text-muted-foreground">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Loading categories...
                    </div>
                  ) : (
                    <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat._id} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {selectedCategory && (
                  <div>
                    <Label>Subcategory</Label>
                    <Select value={selectedSubcategory} onValueChange={handleSubcategoryChange}>
                      <SelectTrigger data-testid="select-subcategory">
                        <SelectValue placeholder="Select subcategory" />
                      </SelectTrigger>
                      <SelectContent>
                        {getSubcategories().map(sub => (
                          <SelectItem key={sub._id} value={sub.name}>{sub.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {selectedSubcategory && getMicroCategories().length > 0 && (
                  <div>
                    <Label>Type</Label>
                    <Select
                      value={formData.microCategory}
                      onValueChange={(v) => handleInputChange("microCategory", v)}
                    >
                      <SelectTrigger data-testid="select-micro-category">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {getMicroCategories().map(micro => (
                          <SelectItem key={micro._id} value={micro.name}>{micro.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    data-testid="input-price"
                    type="number"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="size">Size (optional)</Label>
                    <Input
                      id="size"
                      data-testid="input-size"
                      placeholder="S, M, L, XL"
                      value={formData.size}
                      onChange={(e) => handleInputChange("size", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="color">Color (optional)</Label>
                    <Input
                      id="color"
                      data-testid="input-color"
                      placeholder="Red, Blue..."
                      value={formData.color}
                      onChange={(e) => handleInputChange("color", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="material">Material (optional)</Label>
                    <Input
                      id="material"
                      data-testid="input-material"
                      placeholder="Cotton, Polyester..."
                      value={formData.material}
                      onChange={(e) => handleInputChange("material", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="stock">Stock (optional)</Label>
                    <Input
                      id="stock"
                      data-testid="input-stock"
                      type="number"
                      placeholder="Quantity"
                      value={formData.stock}
                      onChange={(e) => handleInputChange("stock", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Measurement Type</Label>
                    <Select
                      value={formData.measurementType}
                      onValueChange={(v) => handleInputChange("measurementType", v)}
                    >
                      <SelectTrigger data-testid="select-measurement-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal (Unit)</SelectItem>
                        <SelectItem value="metre">By Metre</SelectItem>
                        <SelectItem value="weight">By Weight</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.measurementType !== "normal" && (
                    <div>
                      <Label htmlFor="measurementValue">
                        {formData.measurementType === "metre" ? "Length (Metres)" : "Weight (kg/gm)"}
                      </Label>
                      <Input
                        id="measurementValue"
                        data-testid="input-measurement-value"
                        placeholder={formData.measurementType === "metre" ? "e.g. 5.5" : "e.g. 250gm"}
                        value={formData.measurementValue}
                        onChange={(e) => handleInputChange("measurementValue", e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    data-testid="input-description"
                    placeholder="Describe your product..."
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={4}
                  />
                </div>

                <div>
                  <Label>Upload Images</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative w-20 h-20 rounded-lg bg-muted overflow-hidden group">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          data-testid={`button-remove-image-${idx}`}
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <label className="w-20 h-20 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer">
                      <Upload className="w-5 h-5" />
                      <span className="text-xs mt-1">Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                        data-testid="input-image-upload"
                      />
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Upload up to 5 images</p>
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleNextStep} className="w-full" data-testid="button-continue-package">
              Continue to Package Selection
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {currentStep === "package" && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h2 className="text-lg font-bold text-foreground">Choose Your Package</h2>
              <p className="text-sm text-muted-foreground">Select a package that fits your needs</p>
            </div>

            {loadingPackages ? (
              <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" />
                Loading packages...
              </div>
            ) : (
              <div className="space-y-3">
                {packages.map((pkg) => {
                  const isSelected = selectedPackage?._id === pkg._id;
                  const pkgAdType = pkg.adType || "normal";
                  const validity = getPackageValidity(pkg);
                  return (
                    <Card
                      key={pkg._id}
                      data-testid={`card-package-${pkg._id}`}
                      className={cn(
                        "cursor-pointer transition-all duration-200",
                        isSelected
                          ? "ring-2 ring-primary border-primary bg-primary/5"
                          : "hover:border-primary/50 hover:shadow-md"
                      )}
                      onClick={() => setSelectedPackage(pkg)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                              isSelected ? "scale-110" : "",
                              pkgAdType === "premium" ? "bg-amber-100 text-amber-600" :
                                pkgAdType === "boosted" ? "bg-purple-100 text-purple-600" :
                                  pkgAdType === "featured" ? "bg-blue-100 text-blue-600" :
                                    "bg-muted text-muted-foreground"
                            )}>
                              {getPackageIcon(pkgAdType)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold text-foreground">{pkg.name}</h3>
                                {pkg.isPopular && (
                                  <Badge variant="secondary" className="text-xs bg-secondary/20 text-secondary">Popular</Badge>
                                )}
                              </div>
                              {validity > 0 && (
                                <p className="text-sm text-muted-foreground">{validity} days validity</p>
                              )}
                            </div>
                          </div>
                          <div className="text-right flex flex-col items-end gap-1">
                            <p className="text-lg font-bold text-primary">{formatPrice(pkg.price)}</p>
                            {pkg.listingLimit && (
                              <p className="text-xs text-muted-foreground">{pkg.listingLimit} listings</p>
                            )}
                            {isSelected && (
                              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                <Check className="w-4 h-4 text-primary-foreground" />
                              </div>
                            )}
                          </div>
                        </div>

                        {pkg.features && pkg.features.length > 0 && (
                          <ul className="mt-3 space-y-1.5">
                            {pkg.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Check className="w-3 h-3 text-primary flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            <div className="flex gap-3 pt-4 sticky bottom-20 bg-background pb-2">
              <Button variant="outline" onClick={handlePreviousStep} className="flex-1" data-testid="button-back-details">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNextStep}
                className="flex-1"
                disabled={!selectedPackage}
                data-testid="button-continue-payment"
              >
                Continue to Payment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {currentStep === "payment" && (
          <div className="space-y-4 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border gap-2">
                  <div>
                    <p className="font-medium text-foreground">{formData.itemName}</p>
                    <p className="text-sm text-muted-foreground">{formData.category} {formData.subcategory ? `• ${formData.subcategory}` : ""}</p>
                  </div>
                  <p className="font-medium">{formatPrice(parseInt(formData.price) || 0)}</p>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-border gap-2">
                  <div>
                    <p className="font-medium text-foreground">{selectedPackage?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {getPackageValidity(selectedPackage!)} days {selectedPackage?.adType ? `• ${selectedPackage.adType} ad` : ""}
                    </p>
                  </div>
                  <p className="font-medium">{formatPrice(selectedPackage?.price || 0)}</p>
                </div>

                <div className="flex justify-between items-center text-lg font-bold gap-2">
                  <p className="text-foreground">Total</p>
                  <p className="text-primary" data-testid="text-total-price">{formatPrice(selectedPackage?.price || 0)}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["UPI", "Debit/Credit Card", "Net Banking", "Wallet"].map((method) => (
                    <div
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      data-testid={`option-payment-${method.toLowerCase().replace(/[^a-z]/g, '-')}`}
                      className={cn(
                        "p-3 border rounded-lg flex items-center gap-3 cursor-pointer transition-colors",
                        paymentMethod === method ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        paymentMethod === method ? "border-primary" : "border-muted-foreground/30"
                      )}>
                        {paymentMethod === method && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <span className="text-sm font-medium">{method}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={handlePreviousStep} className="flex-1" data-testid="button-back-package">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handlePayment}
                className="flex-1 bg-primary"
                disabled={submitting}
                data-testid="button-pay"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Pay ${formatPrice(selectedPackage?.price || 0)}`
                )}
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              By proceeding, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default PostAd;
