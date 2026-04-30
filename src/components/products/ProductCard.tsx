import { Heart, Plus, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "sonner";

export interface Product {
  id: string;
  _id?: string;
  name: string;
  brand?: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  mainCategory?: string;
  badge?: string;
  isNew?: boolean;
  rating?: number;
  reviews?: number;
  isFavorite?: boolean;
  isFeatured?: boolean;
  adType?: string;
}

const formatPrice = (price: number) => '₹' + price.toLocaleString('en-IN');

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorite = isInWishlist(product.id || product._id || '');

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="block bg-card rounded-2xl overflow-hidden shadow-card animate-fade-in"
    >
      <div className="relative aspect-square p-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain rounded-xl"
        />

        {(product.isFeatured || product.adType === 'featured') && (
          <span className="absolute top-4 left-4 px-2 py-1 bg-primary text-primary-foreground text-[10px] font-semibold rounded flex items-center gap-1 z-10" data-testid={`badge-featured-${product.id || product._id}`}>
            <Star className="w-3 h-3 fill-current" />
            Featured
          </span>
        )}

        {product.badge && !(product.isFeatured || product.adType === 'featured') && (
          <span className="absolute top-4 left-4 px-2 py-1 bg-primary text-primary-foreground text-[10px] font-semibold rounded uppercase">
            {product.badge}
          </span>
        )}

        {product.discount && (
          <span className="absolute top-4 right-12 px-2 py-1 bg-secondary text-secondary-foreground text-[10px] font-semibold rounded">
            -{product.discount}%
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={cn(
            "absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10",
            isFavorite
              ? "bg-primary/10 text-primary"
              : "bg-card/80 text-muted-foreground shadow-soft hover:text-primary hover:scale-110"
          )}
        >
          <Heart
            className={cn("w-4 h-4", isFavorite && "fill-current")}
          />
        </button>
      </div>

      <div className="p-3 pt-0">
        <h3 className="font-semibold text-sm text-foreground truncate">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2">{product.category}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
