import { useState, useEffect } from "react";
import { ArrowRight, Moon, Loader2, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import { cn } from "@/lib/utils";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { auth } from "@/lib/api";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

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
      toast.success("Login successful!");
      navigate("/");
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

  return (
    <MobileLayout>
      <div className="min-h-screen gradient-header px-4 py-8 pb-20">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold">
            <span className="text-primary">MYNTRA</span>
            <span className="text-foreground">CLOTHING</span>
          </h1>
        </div>

        <div className="bg-card rounded-3xl p-6 shadow-card animate-slide-up">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2" data-testid="text-login-title">
              {otpSent ? "Verify OTP" : "Welcome Back!"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {otpSent
                ? `Enter the 4-digit code sent to +91 ${phoneNumber}`
                : "A peaceful shopping journey starts here."}
            </p>
          </div>

          {!otpSent ? (
            <div className="space-y-4 mb-6">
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
                {sending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Send OTP
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={4}
                  value={otp}
                  onChange={(value) => setOtp(value)}
                >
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
                  className={cn(
                    "font-medium",
                    countdown > 0 ? "text-muted-foreground" : "text-primary"
                  )}
                  data-testid="button-resend-otp"
                >
                  Resend Code
                </button>
                {countdown > 0 && (
                  <span className="text-muted-foreground">
                    00:{countdown.toString().padStart(2, '0')}
                  </span>
                )}
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={otp.length !== 4 || verifying}
                className={cn(
                  "w-full py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2",
                  otp.length === 4
                    ? "gradient-primary text-primary-foreground shadow-card"
                    : "bg-muted text-muted-foreground"
                )}
                data-testid="button-verify-otp"
              >
                {verifying ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Verify & Proceed"
                )}
              </button>

              <button
                onClick={() => { setOtpSent(false); setOtp(""); }}
                className="w-full text-sm text-muted-foreground py-2"
                data-testid="button-change-number"
              >
                Change phone number
              </button>

              <p className="text-center text-xs text-muted-foreground">
                By continuing, you agree to our{" "}
                <span className="underline">Terms of Service</span> and{" "}
                <span className="underline">Privacy Policy</span>.
              </p>
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
};

export default Login;
