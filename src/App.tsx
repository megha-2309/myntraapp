import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { ListingsProvider } from "@/contexts/ListingsContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import Index from "./pages/Index";
import KidsListing from "./pages/KidsListing";
import KidsListing2 from "./pages/KidsListing2";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import PaymentSuccess from "./pages/PaymentSuccess";
import SellerPackages from "./pages/SellerPackages";
import CategoryPage from "./pages/CategoryPage";
import SubcategoryPage from "./pages/SubcategoryPage";
import CartPage from "./pages/CartPage";
import NotFound from "./pages/NotFound";
import PostAd from "./pages/PostAd";
import UserDashboard from "./pages/UserDashboard";
import Checkout from "./pages/Checkout";
import Notifications from "./pages/Notifications";
import Wishlist from "./pages/Wishlist";

// Admin imports
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminListings from "./pages/admin/AdminListings";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminPackages from "./pages/admin/AdminPackages";
import AdminAdvertisements from "./pages/admin/AdminAdvertisements";
import AdminBanners from "./pages/admin/AdminBanners";
import AdminAreas from "./pages/admin/AdminAreas";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminTransactions from "./pages/admin/AdminTransactions";
import AdminReports from "./pages/admin/AdminReports";
import AdminSettings from "./pages/admin/AdminSettings";

// Seller imports
import { SellerLayout } from "./components/seller/SellerLayout";
import SellerDashboardHome from "./pages/seller/SellerDashboardHome";
import SellerProducts from "./pages/seller/SellerProducts";
import SellerAddProduct from "./pages/seller/SellerAddProduct";
import SellerOrders from "./pages/seller/SellerOrders";
import SellerEarnings from "./pages/seller/SellerEarnings";
import SellerPlan from "./pages/seller/SellerPlan";
import SellerSettings from "./pages/seller/SellerSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ListingsProvider>
      <CartProvider>
        <WishlistProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/category/:category" element={<CategoryPage />} />
                <Route path="/subcategories/:category" element={<SubcategoryPage />} />
                <Route path="/kids-listing" element={<KidsListing />} />
                <Route path="/kids-listing-2" element={<KidsListing2 />} />
                <Route path="/product-detail" element={<ProductDetail />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/seller-packages" element={<SellerPackages />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/post-ad" element={<PostAd />} />
                <Route path="/user-dashboard" element={<UserDashboard />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/wishlist" element={<Wishlist />} />

                {/* Seller Dashboard Routes */}
                <Route path="/seller-dashboard" element={<SellerLayout />}>
                  <Route index element={<SellerDashboardHome />} />
                  <Route path="products" element={<SellerProducts />} />
                  <Route path="add-product" element={<SellerAddProduct />} />
                  <Route path="orders" element={<SellerOrders />} />
                  <Route path="earnings" element={<SellerEarnings />} />
                  <Route path="plan" element={<SellerPlan />} />
                  <Route path="settings" element={<SellerSettings />} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="listings" element={<AdminListings />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="packages" element={<AdminPackages />} />
                  <Route path="advertisements" element={<AdminAdvertisements />} />
                  <Route path="banners" element={<AdminBanners />} />
                  <Route path="areas" element={<AdminAreas />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="payments" element={<AdminPayments />} />
                  <Route path="transactions" element={<AdminTransactions />} />
                  <Route path="reports" element={<AdminReports />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </WishlistProvider>
      </CartProvider>
    </ListingsProvider>
  </QueryClientProvider>
);

export default App;
