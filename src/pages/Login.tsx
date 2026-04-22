import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, KeyRound } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { loginSchema, otpSchema } from "@/lib/validation";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"password" | "otp" | "verify-otp">("password");
  const { login, loginWithOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast({ title: "Validation Error", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await login(parsed.data.email, parsed.data.password);
      toast({ title: "Welcome back!", description: "You have logged in successfully." });
      navigate("/dashboard");
    } catch (err: any) {
      const msg = (err?.message || "").toLowerCase();
      let friendly = err?.message || "Invalid credentials.";
      if (msg.includes("invalid login credentials")) {
        friendly = "Email or password is incorrect. Please check and try again.";
      } else if (msg.includes("email not confirmed")) {
        friendly = "Please verify your email first. Check your inbox for the confirmation link.";
      }
      toast({ title: "Login Failed", description: friendly, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = otpSchema.safeParse({ email });
    if (!parsed.success) {
      toast({ title: "Validation Error", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await loginWithOtp(parsed.data.email);
      toast({ title: "OTP Sent!", description: "Check your email for the verification code." });
      setMode("verify-otp");
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to send OTP.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) {
      toast({ title: "Validation Error", description: "Enter the OTP code.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await verifyOtp(email, otp);
      toast({ title: "Welcome!", description: "You have logged in successfully." });
      navigate("/dashboard");
    } catch (err: any) {
      toast({ title: "Verification Failed", description: err.message || "Invalid OTP.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen pt-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl font-bold text-foreground mb-2">
              Welcome <span className="italic text-gradient-gold">Back</span>
            </h1>
            <p className="font-body text-muted-foreground">Sign in to access your account</p>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setMode("password")}
              className={`flex-1 py-2 rounded-md font-body text-sm font-medium transition-colors ${
                mode === "password" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              Password
            </button>
            <button
              onClick={() => setMode("otp")}
              className={`flex-1 py-2 rounded-md font-body text-sm font-medium transition-colors ${
                mode === "otp" || mode === "verify-otp" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              Email OTP
            </button>
          </div>

          {/* Password Login */}
          {mode === "password" && (
            <form onSubmit={handlePasswordLogin} className="glass-card rounded-lg p-8 space-y-5">
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-secondary border border-border rounded-md pl-10 pr-10 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

              <p className="text-center font-body text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary hover:underline">Register</Link>
              </p>
            </form>
          )}

          {/* OTP - Send */}
          {mode === "otp" && (
            <form onSubmit={handleSendOtp} className="glass-card rounded-lg p-8 space-y-5">
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

              <p className="text-center font-body text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary hover:underline">Register</Link>
              </p>
            </form>
          )}

          {/* OTP - Verify */}
          {mode === "verify-otp" && (
            <form onSubmit={handleVerifyOtp} className="glass-card rounded-lg p-8 space-y-5">
              <p className="font-body text-sm text-muted-foreground text-center">
                OTP code sent to <strong className="text-foreground">{email}</strong>
              </p>

              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">OTP Code</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors text-center tracking-[0.3em]"
                    required
                    maxLength={6}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify & Sign In"}
              </button>

              <button
                type="button"
                onClick={() => setMode("otp")}
                className="w-full text-center font-body text-sm text-primary hover:underline"
              >
                Resend OTP
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
