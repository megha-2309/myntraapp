import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { user } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import ImageUploader from "@/components/ui/ImageUploader";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const MAIN_CATEGORIES = [
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "kids", label: "Kids" },
  { value: "home", label: "Home" },
];

const SellerAddProduct = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [categories, setCategories] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);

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
    material: "",
    deliveryDays: "",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await user.getCategories();
        setCategories(res.data?.categories || res.data || []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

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
      toast({
        title: "Error",
        description: "Product name and price are required",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    // Get current location if possible before saving
    let coordinates = [0, 0]; // default
    try {
      if (navigator.geolocation) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
        });
        // [longitude, latitude] for MongoDB 2dsphere index
        coordinates = [position.coords.longitude, position.coords.latitude];
      }
    } catch (geoErr) {
      console.warn("Geolocation failed. Product will use default coordinates.", geoErr);
      // Optional: Ask user if they want to proceed without location
    }

    try {
      await user.createSellerProduct({
        name: formData.name,
        brand: formData.brand,
        price: Number(formData.price),
        originalPrice: formData.originalPrice
          ? Number(formData.originalPrice)
          : undefined,
        category: formData.category,
        mainCategory: formData.mainCategory,
        description: formData.description,
        images: formData.image ? [formData.image] : [],
        image: formData.image || "",
        sizes: formData.sizes,
        stock: formData.stock ? Number(formData.stock) : 0,
        material: formData.material,
        deliveryDays: formData.deliveryDays
          ? Number(formData.deliveryDays)
          : undefined,
        sellerId: currentUser._id,
        location: {
          type: "Point",
          coordinates: coordinates
        }
      });
      toast({ title: "Success", description: "Product added successfully" });
      navigate("/seller-dashboard/products");
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to add product",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-3">
        <Link to="/seller-dashboard/products">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground" data-testid="text-add-product-title">
            Add New Product
          </h1>
          <p className="text-sm text-muted-foreground">
            Fill in the details below to list a new product
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Product Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Product Name *</Label>
            <Input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter product name"
              data-testid="input-product-name"
            />
          </div>
          <div>
            <Label>Brand</Label>
            <Input
              value={formData.brand}
              onChange={(e) =>
                setFormData({ ...formData, brand: e.target.value })
              }
              placeholder="Enter brand name"
              data-testid="input-product-brand"
            />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe your product..."
              rows={4}
              data-testid="input-product-description"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pricing & Stock</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Selling Price *</Label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="₹0"
                data-testid="input-product-price"
              />
            </div>
            <div>
              <Label>Original Price (MRP)</Label>
              <Input
                type="number"
                value={formData.originalPrice}
                onChange={(e) =>
                  setFormData({ ...formData, originalPrice: e.target.value })
                }
                placeholder="₹0"
                data-testid="input-product-original-price"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Stock Quantity</Label>
              <Input
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value })
                }
                placeholder="0"
                data-testid="input-product-stock"
              />
            </div>
            <div>
              <Label>Delivery Days</Label>
              <Input
                type="number"
                value={formData.deliveryDays}
                onChange={(e) =>
                  setFormData({ ...formData, deliveryDays: e.target.value })
                }
                placeholder="3-7"
                data-testid="input-product-delivery"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Category & Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Main Category</Label>
              <Select
                value={formData.mainCategory}
                onValueChange={(val) =>
                  setFormData({ ...formData, mainCategory: val })
                }
              >
                <SelectTrigger data-testid="select-main-category">
                  <SelectValue placeholder="Select category" />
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
              <Label>Sub Category</Label>
              <Select
                value={formData.category}
                onValueChange={(val) =>
                  setFormData({ ...formData, category: val })
                }
              >
                <SelectTrigger data-testid="select-sub-category">
                  <SelectValue placeholder="Select sub-category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat: any) => (
                    <SelectItem
                      key={cat._id || cat.id}
                      value={cat._id || cat.id || cat.name}
                    >
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Material</Label>
            <Input
              value={formData.material}
              onChange={(e) =>
                setFormData({ ...formData, material: e.target.value })
              }
              placeholder="e.g., Cotton, Polyester"
              data-testid="input-product-material"
            />
          </div>
          <div>
            <Label>Available Sizes</Label>
            <div className="flex flex-wrap gap-3 mt-2">
              {SIZES.map((size) => (
                <div key={size} className="flex items-center gap-1.5">
                  <Checkbox
                    id={`size-${size}`}
                    checked={formData.sizes.includes(size)}
                    onCheckedChange={() => handleSizeToggle(size)}
                    data-testid={`checkbox-size-${size.toLowerCase()}`}
                  />
                  <Label
                    htmlFor={`size-${size}`}
                    className="text-sm cursor-pointer"
                  >
                    {size}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Product Images</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ImageUploader
            label="Main Product Image"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
            previewSize="lg"
          />
          <p className="text-xs text-muted-foreground">
            Upload a clear product photo (PNG, JPG, WebP — max 5MB). It will appear on your product listing.
          </p>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3 justify-end">
        <Button
          variant="outline"
          onClick={() => navigate("/seller-dashboard/products")}
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={submitting}
          data-testid="button-submit-product"
        >
          {submitting ? "Adding Product..." : "Add Product"}
        </Button>
      </div>
    </div>
  );
};

export default SellerAddProduct;
