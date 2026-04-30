import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Heart, Phone, MessageCircle, Minus, Plus, Share2, ArrowLeft, ShoppingBag, Star, User, X, Send, ShieldCheck, Award, Clock, MapPin, CheckCircle2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { user as userApi, chat } from "@/lib/api";

const formatPrice = (price: number): string => {
  return `\u20B9${price.toLocaleString('en-IN')}`;
};

interface ProductData {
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
  image: string;
  images: string[];
  sizes: string[];
  colors: string[];
  badge?: string;
  adType: string;
  rating: number;
  reviews: number;
  stock: number;
  deliveryDays: number;
  material?: string;
  isNew: boolean;
  sellerId?: string;
  seller?: {
    name: string;
    businessName?: string;
    cityName?: string;
    sellerPlan?: string;
  };
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, totalItems } = useCart();

  const [product, setProduct] = useState<ProductData | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showSellerModal, setShowSellerModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = currentUser._id || currentUser.id;

  useEffect(() => {
    if (!id) return;

    // Auto-open chat if navigated with ?chat=true
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('chat') === 'true') {
      setShowChatModal(true);
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await userApi.getProduct(id);
        const p = response.data;
        setProduct(p);
        if (p.sizes && p.sizes.length > 0) setSelectedSize(p.sizes[0]);
        if (p.colors && p.colors.length > 0) setSelectedColor(p.colors[0]);
        setSelectedImage(0);

        try {
          const relatedRes = await userApi.getRelatedProducts(id);
          setRelatedProducts(relatedRes.data || []);
        } catch (e) {
          console.error('Error fetching related:', e);
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        toast.error('Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    let interval: any;
    if (showChatModal && product?.sellerId && userId) {
      const fetchMessages = async () => {
        try {
          const urlParams = new URLSearchParams(window.location.search);
          const buyerIdFromUrl = urlParams.get('buyer');
          const isSeller = product.sellerId === userId;
          const conversationBuyerId = (isSeller && buyerIdFromUrl) ? buyerIdFromUrl : userId;

          const pId = product._id || (product as any).id;
          const res = await chat.getConversation(conversationBuyerId, product.sellerId!, pId);
          setMessages(res.data);
        } catch (err) {
          console.error("Failed to fetch messages");
        }
      };
      fetchMessages();
      interval = setInterval(fetchMessages, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showChatModal, product, userId]);

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;
    if (!userId) {
      toast.error("Please login to chat with seller");
      navigate("/login");
      return;
    }
    if (!product?.sellerId) {
      toast.error("Seller not found");
      return;
    }

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const buyerIdFromUrl = urlParams.get('buyer');
      const isSeller = product.sellerId === userId;
      const conversationBuyerId = (isSeller && buyerIdFromUrl) ? buyerIdFromUrl : userId;
      const receiverId = isSeller ? conversationBuyerId : product.sellerId;

      const pId = product._id || (product as any).id;
      await chat.sendMessage({
        senderId: userId,
        receiverId: receiverId,
        productId: pId,
        message: chatMessage
      });
      setChatMessage("");
      const res = await chat.getConversation(conversationBuyerId, product.sellerId, pId);
      setMessages(res.data);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || "Failed to send message");
    }
  };

  if (loading || !product) {
    return (
      <MobileLayout>
        <header className="sticky top-0 z-40 bg-card border-b border-border py-3 px-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="font-bold text-lg">
              <span className="text-primary">MYNTRA</span>
              <span className="text-foreground">CLOTHING</span>
            </h1>
            <Link to="/cart" className="p-2 -mr-2 relative">
              <ShoppingBag className="w-5 h-5 text-foreground" />
            </Link>
          </div>
        </header>
        <div className="p-4 space-y-4">
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-8 w-1/3" />
        </div>
      </MobileLayout>
    );
  }

  const handleAddToCart = () => {
    const cartProduct = {
      id: product._id,
      name: product.name,
      category: product.subcategory || product.category,
      mainCategory: product.mainCategory as "men" | "women" | "kids" | "home",
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      badge: product.badge,
      discount: product.discount,
      isNew: product.isNew,
    };
    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  const handleShare = () => {
    navigator.share?.({
      title: product.name,
      text: `Check out ${product.name} - ${formatPrice(product.price)}`,
      url: window.location.href,
    }).catch(() => {
      toast.success("Link copied to clipboard!");
    });
  };

  const getBadgeStyle = (badge: string) => {
    switch (badge?.toUpperCase()) {
      case "FEATURED":
        return "bg-blue-500 text-white";
      case "BOOSTED":
      case "BESTSELLER":
        return "bg-purple-500 text-white";
      case "PREMIUM":
        return "bg-amber-500 text-white";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <MobileLayout>
      <header className="sticky top-0 z-40 bg-card border-b border-border py-1.5 px-3">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="font-bold text-sm">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">CLOTHING</span>
          </h1>
          <Link to="/cart" className="p-1.5 -mr-1.5 relative" data-testid="link-cart">
            <ShoppingBag className="w-4 h-4 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[9px] rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      <div className="pb-24 bg-[#f5f6f8] min-h-screen">
        <div className="relative bg-white pt-1.5 pb-2 px-3 animate-fade-in rounded-b-xl shadow-sm">
          <div className="relative h-[25vh] rounded-xl overflow-hidden bg-muted shadow-sm">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
              data-testid="img-product-main"
            />

            {product.badge && (
              <span className={cn(
                "absolute top-2 left-2 px-2 py-0.5 text-[9px] font-bold rounded-full",
                getBadgeStyle(product.badge)
              )}>
                {product.badge}
              </span>
            )}

            {product.discount && product.discount > 0 && (
              <Badge className="absolute top-0 right-10 bg-green-500 text-white rounded-t-none rounded-b border-none px-1.5 py-0.5 text-[10px]">
                -{product.discount}%
              </Badge>
            )}

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={cn(
                "absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all bg-white shadow-sm",
                isFavorite
                  ? "text-[#fb2c86]"
                  : "text-slate-400"
              )}
            >
              <Heart className={cn("w-3.5 h-3.5", isFavorite && "fill-current")} />
            </button>
          </div>

          {images.length > 1 && (
            <div className="flex gap-1.5 mt-2 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "w-8 h-8 rounded-lg overflow-hidden border transition-all",
                    selectedImage === idx ? "border-[#fb2c86]" : "border-transparent"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-3 flex flex-col gap-2.5 animate-slide-up bg-transparent pt-3 pb-8">
          <div>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {product.brand && (
                  <p className="text-[10px] text-[#fb2c86] font-extrabold uppercase tracking-widest mb-0.5">
                    {product.brand}
                  </p>
                )}
                <h1 className="text-lg font-bold text-[#1e293b] leading-tight" data-testid="text-product-name">
                  {product.name}
                </h1>
                <p className="text-[11px] text-slate-500 font-medium my-0.5">
                  {product.category}{product.subcategory ? ` - ${product.subcategory}` : ''}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-500 shrink-0 shadow-sm ml-2"></div>
            </div>

            {product.rating > 0 && (
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1 bg-[#10b981] text-white px-1.5 py-0.5 rounded text-[10px] font-bold shadow-sm">
                  <span>{product.rating.toFixed(1)}</span>
                  <Star className="w-2.5 h-2.5 fill-current" />
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  {product.reviews} Reviews
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-[#1e293b] tracking-tight" data-testid="text-product-price">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-sm text-slate-400 line-through font-semibold pt-0.5">
                  {formatPrice(product.originalPrice)}
                </span>
                {product.discount && product.discount > 0 && (
                  <Badge className="bg-[#10b981] text-white border-none px-1.5 py-0.5 rounded-full text-[9px] font-bold shadow-sm self-center">
                    {product.discount}% OFF
                  </Badge>
                )}
              </>
            )}
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[#1e293b] mb-1.5">
                Select Size
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    data-testid={`button-size-${size}`}
                    className={cn(
                      "min-w-10 h-8 px-2.5 rounded-full flex items-center justify-center text-[11px] font-bold transition-all border",
                      selectedSize === size
                        ? "bg-[#fb2c86] text-white border-[#fb2c86] shadow-sm"
                        : "bg-white text-[#1e293b] border-slate-200"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[#1e293b] mb-1.5">
                Select Color
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    data-testid={`button-color-${color}`}
                    className={cn(
                      "px-3 h-8 rounded-full flex items-center justify-center text-[11px] font-bold transition-all border",
                      selectedColor === color
                        ? "bg-[#fb2c86] text-white border-[#fb2c86] shadow-sm"
                        : "bg-white text-[#1e293b] border-slate-200"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-xs font-bold text-[#1e293b] mb-1.5">
              Quantity
            </p>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#1e293b] shadow-sm"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-sm font-bold w-4 text-center text-[#1e293b]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#1e293b] shadow-sm"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          {product.deliveryDays > 0 && (
            <div className="p-2 rounded-lg bg-[#ecfdf5] border border-[#a7f3d0]">
              <p className="text-[11px] text-[#059669] font-semibold">
                Free Delivery in {product.deliveryDays} days
              </p>
            </div>
          )}

          {product.description && (
            <div>
              <p className="text-xs font-bold text-[#1e293b] mb-1">
                Description
              </p>
              <p className="text-[11px] text-slate-500 leading-snug font-medium">
                {product.description}
              </p>
            </div>
          )}

          {product.material && (
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-[#aeb7c7] text-[#1e293b] shadow-sm">
                <p className="text-[9px] font-medium opacity-70 mb-0.5">Material</p>
                <p className="text-xs font-semibold">{product.material}</p>
              </div>
              <div className="p-2 rounded-lg bg-[#aeb7c7] text-[#1e293b] shadow-sm">
                <p className="text-[9px] font-medium opacity-70 mb-0.5">Stock</p>
                <p className="text-xs font-semibold">{product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>
              </div>
            </div>
          )}

          {relatedProducts.length > 0 && (
            <div className="pt-4">
              <h2 className="text-lg font-bold text-foreground mb-4">Related Products</h2>
              <div className="grid grid-cols-2 gap-3">
                {relatedProducts.map((rp) => (
                  <Link
                    key={rp._id}
                    to={`/product/${rp._id}`}
                    data-testid={`card-related-${rp._id}`}
                    className="bg-card rounded-xl overflow-hidden border border-border"
                  >
                    <div className="relative aspect-[3/4]">
                      <img
                        src={rp.image || (rp.images && rp.images[0]) || ''}
                        alt={rp.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-bold text-xs text-foreground uppercase tracking-wide truncate">
                        {rp.brand || rp.category}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate mb-1">{rp.name}</p>
                      <span className="font-bold text-sm text-foreground">{formatPrice(rp.price)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-white border-t border-slate-200 p-2 z-50">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex-[0.4] h-10 rounded-lg border-slate-200 text-[#1e293b] font-bold text-[11px] shadow-sm hover:bg-slate-50"
            onClick={() => {
              if (!userId) {
                toast.error("Please login to chat with seller");
                navigate("/login");
              } else {
                setShowChatModal(true);
              }
            }}
            data-testid="button-chat"
          >
            <MessageCircle className="w-3.5 h-3.5 mr-1" />
            Chat
          </Button>
          <Button
            className="flex-1 h-10 rounded-lg bg-[#fb2c86] hover:bg-[#e4186d] text-white font-bold text-[11px] shadow-sm"
            onClick={() => setShowSellerModal(true)}
            data-testid="button-seller-details"
          >
            Seller Details
            <User className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </div>

      {showSellerModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-card w-full max-w-[360px] rounded-3xl shadow-2xl overflow-hidden relative border border-border/50">
            {/* Header/Cover Image section */}
            <div className="relative h-24 bg-gradient-to-r from-primary/80 via-primary to-purple-500">
              <div className="absolute inset-0 bg-white/10 pattern-dots" />
              <button
                onClick={() => setShowSellerModal(false)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full backdrop-blur-sm transition-all text-white/90 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 pb-6">
              {/* Profile Avatar */}
              <div className="flex justify-between items-end -mt-10 mb-4 relative z-10">
                <div className="relative">
                  <div className="w-20 h-20 bg-card rounded-2xl flex items-center justify-center text-primary font-bold text-3xl shadow-lg border-4 border-card">
                    <div className="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center uppercase">
                      {product.seller?.businessName?.charAt(0) || product.seller?.name?.charAt(0) || product.brand?.charAt(0) || 'S'}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-card shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <div className="mb-2">
                  <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-none shadow-sm gap-1 px-2.5 py-1">
                    <Award className="w-3.5 h-3.5" />
                    <span className="font-bold text-[10px] uppercase tracking-wider">
                      {product.seller?.sellerPlan && product.seller.sellerPlan !== 'none' && product.seller.sellerPlan !== 'free' ? `${product.seller.sellerPlan} Seller` : 'Verified Seller'}
                    </span>
                  </Badge>
                </div>
              </div>

              {/* Info section */}
              <div className="space-y-1 mb-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-xl text-foreground tracking-tight">
                    {product.seller?.businessName || product.seller?.name || product.brand || "Verified Premium Seller"}
                  </h3>
                  <ShieldCheck className="w-5 h-5 text-blue-500" />
                </div>

                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mt-2">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{product.seller?.cityName || 'India'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Since 2021</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 mt-2 mb-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center transition-transform hover:scale-105">
                  <div className="flex items-center gap-1 font-black text-foreground text-lg">
                    4.8 <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
                  </div>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mt-1">Rating</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center transition-transform hover:scale-105">
                  <div className="font-black text-foreground text-lg">15K+</div>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mt-1">Orders</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center transition-transform hover:scale-105">
                  <div className="font-black text-green-600 text-lg">98%</div>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mt-1">Pos. Feedback</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  className="flex-1 rounded-xl h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md shadow-primary/20"
                  onClick={() => {
                    setShowSellerModal(false);
                    if (!userId) {
                      toast.error("Please login to chat with seller");
                      navigate("/login");
                    } else {
                      setShowChatModal(true);
                    }
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message Seller
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl h-11 font-bold border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  onClick={() => setShowSellerModal(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showChatModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-card w-full max-w-sm rounded-2xl shadow-xl overflow-hidden relative border border-border flex flex-col h-[60vh]">
            <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold uppercase">
                  {product.seller?.businessName?.charAt(0) || product.seller?.name?.charAt(0) || product.brand?.charAt(0) || 'S'}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    {product.seller?.businessName || product.seller?.name || product.brand || "Verified Seller"}
                  </h3>
                  <p className="text-[10px] text-green-500 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowChatModal(false)}
                className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10">
              <div className="text-center">
                <span className="text-[10px] text-muted-foreground bg-muted px-2 py-1 rounded-full">Started Chat</span>
              </div>
              <div className="flex justify-start">
                <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground max-w-[80%] shadow-soft border border-border/50">
                  Hi there! 👋 How can I help you regarding <strong>{product.name}</strong>?
                </div>
              </div>

              {messages.map((msg, idx) => (
                <div key={idx} className={cn("flex", msg.senderId === userId ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "px-4 py-3 rounded-2xl text-sm max-w-[80%] shadow-soft border border-border/50 break-words",
                    msg.senderId === userId
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-muted text-foreground rounded-tl-sm"
                  )}>
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-border bg-card">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="w-full pl-4 pr-12 py-3 bg-muted/50 rounded-full text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage();
                  }}
                />
                <button
                  className="absolute right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                  onClick={handleSendMessage}
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MobileLayout>
  );
};

export default ProductDetail;
