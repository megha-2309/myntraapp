import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import BottomNav from "@/components/layout/BottomNav";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

const formatPrice = (price: number) => '₹' + price.toLocaleString('en-IN');

const CartPage = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, totalAmount, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <MobileLayout>
        <header className="sticky top-0 z-40 bg-card border-b border-border">
          <div className="flex items-center gap-3 p-4">
            <Link to="/" className="p-1">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <h1 className="font-semibold text-lg text-foreground">Shopping Bag</h1>
          </div>
        </header>

        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Your bag is empty</h2>
          <p className="text-muted-foreground text-center mb-6">
            Looks like you haven't added anything to your bag yet.
          </p>
          <Button onClick={() => navigate("/")} className="gradient-primary">Start Shopping</Button>
        </div>

        <BottomNav />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-1">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <h1 className="font-semibold text-lg text-foreground">
              Shopping Bag ({items.length})
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-primary font-medium"
          >
            Clear All
          </button>
        </div>
      </header>

      {/* Cart Items */}
      <div className="px-4 py-4 space-y-4 pb-48">
        {items.map((item) => (
          <div
            key={`${item.product.id}-${item.size}`}
            className="bg-card rounded-2xl p-4 shadow-card flex gap-4"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-24 h-24 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {item.product.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-1">
                {item.product.category}
              </p>
              {item.size && (
                <p className="text-xs text-muted-foreground mb-2">
                  Size: {item.size}
                </p>
              )}
              <div className="flex items-center justify-between">
                <span className="font-bold text-primary">
                  {formatPrice(item.product.price)}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    className="w-7 h-7 rounded-full bg-muted flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-medium w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    className="w-7 h-7 rounded-full bg-muted flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.product.id)}
              className="p-2 text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {/* Checkout Footer */}
      <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border p-4 max-w-[420px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-muted-foreground">Total Amount</span>
          <span className="text-xl font-bold text-foreground">
            {formatPrice(totalAmount)}
          </span>
        </div>
        <Link to="/checkout">
          <Button className="w-full gradient-primary py-6 text-lg font-semibold" data-testid="button-proceed-checkout">
            Proceed to Checkout
          </Button>
        </Link>
      </div>

      <BottomNav />
    </MobileLayout>
  );
};

export default CartPage;
