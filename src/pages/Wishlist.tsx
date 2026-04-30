import { useWishlist } from "@/contexts/WishlistContext";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import MobileLayout from "@/components/layout/MobileLayout";
import ProductCard from "@/components/products/ProductCard";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => {
    const { wishlist } = useWishlist();

    return (
        <MobileLayout>
            <Header variant="back" title="My Wishlist" showSearch={false} />

            <div className="px-4 py-6 pb-24">
                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Heart className="w-6 h-6 fill-primary text-primary" />
                    My Wishlist
                    <span className="text-muted-foreground text-sm font-normal ml-2">
                        ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
                    </span>
                </h1>

                {wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <Heart className="w-12 h-12 text-primary/50" />
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
                        <p className="text-muted-foreground mb-6 max-w-md">
                            Save items that you like in your wishlist. Review them anytime and easily move them to the cart.
                        </p>
                        <Link
                            to="/"
                            className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3">
                        {wishlist.map((product) => (
                            <ProductCard key={product.id || product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            <BottomNav />
        </MobileLayout>
    );
};

export default Wishlist;
