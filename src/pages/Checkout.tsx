import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Loader2, Phone, MapPin, CreditCard, Truck, ShoppingBag, CheckCircle2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import { useCart } from "@/contexts/CartContext";
import { auth, user } from "@/lib/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const formatPrice = (price: number) => '₹' + price.toLocaleString('en-IN');

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();

  const [step, setStep] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const [fullName, setFullName] = useState("");
  const [addressPhone, setAddressPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placingOrder, setPlacingOrder] = useState(false);

  const deliveryFee = totalAmount >= 499 ? 0 : 49;
  const finalTotal = totalAmount + deliveryFee;

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try {
        const parsed = JSON.parse(userStr);
        setIsLoggedIn(true);
        setCurrentUser(parsed);
        setStep(2);
        if (parsed.phone) setAddressPhone(parsed.phone);
        if (parsed.name) setFullName(parsed.name);
      } catch {
        setIsLoggedIn(false);
      }
    }
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }
    try {
      setSending(true);
      const response = await auth.sendOtp(phoneNumber);
      setOtpSent(true);
      setCountdown(30);
      if (response.data.debug_otp) {
        toast.success(`OTP sent! (Demo OTP: ${response.data.debug_otp})`);
      } else {
        toast.success("OTP sent to your mobile number");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to send OTP");
    } finally {
      setSending(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 4) return;
    try {
      setVerifying(true);
      const response = await auth.verifyOtp(phoneNumber, otp);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setCurrentUser(response.data.user);
      setIsLoggedIn(true);
      setAddressPhone(phoneNumber);
      if (response.data.user?.name) setFullName(response.data.user.name);
      toast.success("Login successful!");
      setStep(2);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Invalid OTP");
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0) return;
    await handleSendOtp();
  };

  const handleAddressSubmit = () => {
    if (!fullName.trim()) { toast.error("Please enter your full name"); return; }
    if (!addressPhone.trim() || addressPhone.length < 10) { toast.error("Please enter a valid phone number"); return; }
    if (!address.trim()) { toast.error("Please enter your address"); return; }
    if (!city.trim()) { toast.error("Please enter your city"); return; }
    if (!pincode.trim() || pincode.length < 6) { toast.error("Please enter a valid 6-digit pincode"); return; }
    setStep(3);
  };

  const handlePlaceOrder = async () => {
    try {
      setPlacingOrder(true);
      const isOnlinePayment = paymentMethod !== "cod";

      const orderData = {
        userId: currentUser?._id || currentUser?.id,
        items: items.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          size: item.size || "",
          image: item.product.image,
        })),
        amount: finalTotal,
        finalAmount: finalTotal,
        totalAmount: finalTotal,
        shippingAddress: {
          name: fullName,
          phone: addressPhone,
          address,
          city,
          pincode,
        },
        paymentMethod,
        paymentStatus: "pending",
      };

      if (isOnlinePayment) {
        // Step 1: Load Razorpay script
        const res = await loadRazorpayScript();
        if (!res) {
          toast.error("Razorpay SDK failed to load. Are you online?");
          setPlacingOrder(false);
          return;
        }

        // Step 2: Fetch Razorpay Key
        const keyRes = await user.getRazorpayKey();
        if (!keyRes.data.key) {
          toast.error("Contact admin to add Razorpay Key in settings.");
          setPlacingOrder(false);
          return;
        }

        // Step 3: Create Order on Backend
        const rzpOrderRes = await user.createRazorpayOrder(finalTotal);
        if (!rzpOrderRes.data || !rzpOrderRes.data.id) {
          toast.error("Server error. Please try again.");
          setPlacingOrder(false);
          return;
        }

        // Step 4: Open Razorpay Checkout
        const paymentObject = new (window as any).Razorpay({
          key: keyRes.data.key,
          amount: rzpOrderRes.data.amount,
          currency: rzpOrderRes.data.currency,
          name: "Myntra Clone",
          description: "Purchase Order",
          order_id: rzpOrderRes.data.id,
          handler: async function (response: any) {
            try {
              // Step 5: Verify Payment & Create System Order
              await user.verifyRazorpayPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });

              // Payment Success -> Create Order in DB
              orderData.paymentStatus = "success";
              await user.createOrder(orderData);
              clearCart();
              toast.success("Payment Received & Order Placed Successfully!");
              navigate("/payment-success?type=order");
            } catch (err) {
              toast.error("Payment verification failed.");
            }
          },
          prefill: {
            name: fullName,
            contact: addressPhone,
          },
          theme: {
            color: "#fb2c86",
          },
        });
        paymentObject.on('payment.failed', function (response: any) {
          toast.error("Payment Failed. Try again.");
        });
        paymentObject.open();

      } else {
        // Cash on Delivery
        await user.createOrder(orderData);
        clearCart();
        toast.success("Order placed successfully!");
        navigate("/payment-success?type=order");
      }

    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to place order");
    } finally {
      if (paymentMethod === "cod") {
        setPlacingOrder(false); // only rest for COD since online opens a popup
      }
    }
  };

  const stepIndicator = (
    <div className="flex items-center justify-center gap-2 py-4 px-4" data-testid="step-indicator">
      {[
        { num: 1, label: "Login" },
        { num: 2, label: "Address" },
        { num: 3, label: "Payment" },
      ].map((s, i) => (
        <div key={s.num} className="flex items-center gap-2">
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors",
              step >= s.num
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
          </div>
          <span className={cn(
            "text-xs font-medium hidden sm:inline",
            step >= s.num ? "text-foreground" : "text-muted-foreground"
          )}>
            {s.label}
          </span>
          {i < 2 && <div className={cn("w-8 h-0.5", step > s.num ? "bg-primary" : "bg-muted")} />}
        </div>
      ))}
    </div>
  );

  return (
    <MobileLayout>
      <header className="sticky top-0 z-40 gradient-header py-4 px-4">
        <div className="flex items-center justify-between">
          <Link to="/cart" className="p-2 -ml-2" data-testid="button-back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="font-bold text-lg">
            <span className="text-primary">Checkout</span>
          </h1>
          <div className="w-9" />
        </div>
      </header>

      {stepIndicator}

      <div className="px-4 pb-32">
        {step === 1 && !isLoggedIn && (
          <div className="animate-fade-in" data-testid="section-auth">
            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-lg font-bold text-foreground mb-1" data-testid="text-auth-title">
                  {otpSent ? "Verify OTP" : "Login to Continue"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {otpSent
                    ? `Enter the 4-digit code sent to +91 ${phoneNumber}`
                    : "One-time signup - your account will be created automatically"}
                </p>
              </div>

              {!otpSent ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                        +91
                      </span>
                      <input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="w-full pl-14 pr-4 py-4 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleSendOtp}
                    disabled={sending || phoneNumber.length < 10}
                    className={cn(
                      "w-full gradient-primary text-primary-foreground py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-card transition-opacity",
                      (sending || phoneNumber.length < 10) ? "opacity-50" : "hover:opacity-90"
                    )}
                    data-testid="button-send-otp"
                  >
                    {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send OTP"}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <InputOTP maxLength={4} value={otp} onChange={(value) => setOtp(value)} data-testid="input-otp">
                      <InputOTPGroup className="gap-3">
                        <InputOTPSlot index={0} className="w-14 h-14 text-xl border-border rounded-xl" />
                        <InputOTPSlot index={1} className="w-14 h-14 text-xl border-border rounded-xl" />
                        <InputOTPSlot index={2} className="w-14 h-14 text-xl border-border rounded-xl" />
                        <InputOTPSlot index={3} className="w-14 h-14 text-xl border-border rounded-xl" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <button
                      onClick={handleResendOtp}
                      disabled={countdown > 0}
                      className={cn("font-medium", countdown > 0 ? "text-muted-foreground" : "text-primary")}
                      data-testid="button-resend-otp"
                    >
                      Resend Code
                    </button>
                    {countdown > 0 && (
                      <span className="text-muted-foreground">00:{countdown.toString().padStart(2, '0')}</span>
                    )}
                  </div>

                  <button
                    onClick={handleVerifyOtp}
                    disabled={otp.length !== 4 || verifying}
                    className={cn(
                      "w-full py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2",
                      otp.length === 4 ? "gradient-primary text-primary-foreground shadow-card" : "bg-muted text-muted-foreground"
                    )}
                    data-testid="button-verify-otp"
                  >
                    {verifying ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify & Continue"}
                  </button>

                  <button
                    onClick={() => { setOtpSent(false); setOtp(""); }}
                    className="w-full text-sm text-muted-foreground py-2"
                    data-testid="button-change-number"
                  >
                    Change phone number
                  </button>
                </div>
              )}
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in space-y-4" data-testid="section-address">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-bold text-foreground" data-testid="text-address-title">Shipping Address</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    data-testid="input-fullname"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">+91</span>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={addressPhone}
                      onChange={(e) => setAddressPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="w-full pl-14 pr-4 py-3 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                      data-testid="input-address-phone"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Address</label>
                  <textarea
                    placeholder="House no., Building, Street, Area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    data-testid="input-address"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">City</label>
                    <input
                      type="text"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                      data-testid="input-city"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Pincode</label>
                    <input
                      type="tel"
                      placeholder="6-digit pincode"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full px-4 py-3 border border-border rounded-xl text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                      data-testid="input-pincode"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleAddressSubmit}
                  className="w-full gradient-primary py-6 text-base font-semibold"
                  data-testid="button-continue-to-payment"
                >
                  Continue to Payment
                </Button>
              </div>
            </Card>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in space-y-4" data-testid="section-order-summary">
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-bold text-foreground" data-testid="text-order-summary-title">Order Summary</h2>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-3 py-2 border-b border-border last:border-0" data-testid={`order-item-${item.product.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.product.name}</p>
                      {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold text-foreground mb-3" data-testid="text-price-details">Price Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                  <span className="text-foreground" data-testid="text-subtotal">{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className={cn("font-medium", deliveryFee === 0 ? "text-green-600" : "text-foreground")} data-testid="text-delivery-fee">
                    {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary" data-testid="text-total">{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground" data-testid="text-payment-method-title">Payment Method</h3>
              </div>

              <div className="space-y-2">
                {[
                  { id: "cod", label: "Cash on Delivery", icon: Truck },
                  { id: "upi", label: "UPI", icon: Phone },
                  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl border transition-colors text-left",
                      paymentMethod === method.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    )}
                    data-testid={`button-payment-${method.id}`}
                  >
                    <method.icon className={cn("w-5 h-5", paymentMethod === method.id ? "text-primary" : "text-muted-foreground")} />
                    <span className={cn("text-sm font-medium", paymentMethod === method.id ? "text-foreground" : "text-muted-foreground")}>
                      {method.label}
                    </span>
                    <div className={cn(
                      "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center",
                      paymentMethod === method.id ? "border-primary" : "border-muted-foreground/30"
                    )}>
                      {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold text-foreground mb-2" data-testid="text-deliver-to">Deliver To</h3>
              <p className="text-sm text-foreground font-medium">{fullName}</p>
              <p className="text-sm text-muted-foreground">{address}</p>
              <p className="text-sm text-muted-foreground">{city} - {pincode}</p>
              <p className="text-sm text-muted-foreground">Phone: +91 {addressPhone}</p>
              <button
                onClick={() => setStep(2)}
                className="text-sm text-primary font-medium mt-2"
                data-testid="button-change-address"
              >
                Change Address
              </button>
            </Card>
          </div>
        )}
      </div>

      {step === 3 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 max-w-[420px] mx-auto z-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground text-sm">Total Amount</span>
            <span className="text-lg font-bold text-foreground" data-testid="text-footer-total">{formatPrice(finalTotal)}</span>
          </div>
          <Button
            onClick={handlePlaceOrder}
            disabled={placingOrder}
            className="w-full gradient-primary py-6 text-base font-semibold"
            data-testid="button-place-order"
          >
            {placingOrder ? <Loader2 className="w-5 h-5 animate-spin" /> : "Place Order"}
          </Button>
        </div>
      )}
    </MobileLayout>
  );
};

export default Checkout;
