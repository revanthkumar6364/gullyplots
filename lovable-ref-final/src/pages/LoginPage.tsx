import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, User, ShieldCheck, Phone, Lock, AlertTriangle } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

type LoginMode = "password" | "otp";
type LoginStep = "credentials" | "otp-verify";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("buyer");
  const [loginMode, setLoginMode] = useState<LoginMode>("password");
  const [loginStep, setLoginStep] = useState<LoginStep>("credentials");
  const [otp, setOtp] = useState("");

  // Demo suspended accounts
  const suspendedAccounts = ["suspended@gullyplots.com", "9999999999"];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if account is suspended (demo)
    if (suspendedAccounts.some(s => emailOrPhone.includes(s))) {
      toast({
        title: "Account Suspended",
        description: "Your account has been suspended. Please contact support for assistance.",
        variant: "destructive",
      });
      return;
    }

    if (loginMode === "otp") {
      // Send OTP
      setLoginStep("otp-verify");
      toast({ title: "OTP Sent", description: `A 6-digit OTP has been sent to ${emailOrPhone}.` });
      return;
    }

    if (!emailOrPhone.trim() || !password.trim()) {
      toast({ title: "Missing Fields", description: "Please enter your credentials.", variant: "destructive" });
      return;
    }

    login(emailOrPhone, password, role);
    toast({ title: "Welcome Back!", description: `Logged in as ${role}.` });
    if (role === "admin") navigate("/admin");
    else if (role === "builder") navigate("/builder");
    else navigate("/buyer");
  };

  const handleOTPVerify = () => {
    if (otp.length < 6) {
      toast({ title: "Invalid OTP", description: "Please enter the complete 6-digit OTP.", variant: "destructive" });
      return;
    }
    login(emailOrPhone, "", role);
    toast({ title: "Welcome Back!", description: `Logged in via OTP as ${role}.` });
    if (role === "admin") navigate("/admin");
    else if (role === "builder") navigate("/builder");
    else navigate("/buyer");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link to="/" className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="h-7 w-7 text-accent" />
            <span className="text-xl font-heading font-bold">GullyPlots</span>
          </Link>
          <CardTitle className="font-heading text-2xl">Welcome Back</CardTitle>
          <CardDescription className="font-body">Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={role} onValueChange={(v) => setRole(v as UserRole)} className="mb-6">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="buyer" className="gap-1.5 font-body text-xs">
                <User className="h-3.5 w-3.5" /> Buyer
              </TabsTrigger>
              <TabsTrigger value="builder" className="gap-1.5 font-body text-xs">
                <Building2 className="h-3.5 w-3.5" /> Builder
              </TabsTrigger>
              <TabsTrigger value="admin" className="gap-1.5 font-body text-xs">
                <ShieldCheck className="h-3.5 w-3.5" /> Admin
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {loginStep === "credentials" && (
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Login Mode Toggle */}
              <div className="flex gap-2 mb-2">
                <Button
                  type="button"
                  variant={loginMode === "password" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 gap-1.5 text-xs"
                  onClick={() => setLoginMode("password")}
                >
                  <Lock className="h-3.5 w-3.5" /> Password
                </Button>
                <Button
                  type="button"
                  variant={loginMode === "otp" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 gap-1.5 text-xs"
                  onClick={() => setLoginMode("otp")}
                >
                  <Phone className="h-3.5 w-3.5" /> OTP Login
                </Button>
              </div>

              <div className="space-y-2">
                <Label className="font-body">{loginMode === "otp" ? "Phone Number" : "Email or Phone"}</Label>
                <Input
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder={loginMode === "otp" ? "+91 98765 43210" : "you@example.com"}
                  className="font-body"
                  required
                />
              </div>

              {loginMode === "password" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="font-body">Password</Label>
                    <Link to="/forgot-password" className="text-xs font-body text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="font-body"
                  />
                </div>
              )}

              <Button type="submit" className="w-full gap-2" size="lg">
                {loginMode === "otp" ? (
                  <><Phone className="h-4 w-4" /> Send OTP</>
                ) : (
                  "Sign In"
                )}
              </Button>
              <div className="text-center">
                <Link to="/register" className="text-sm font-body text-primary hover:underline">Don't have an account? Register</Link>
              </div>
            </form>
          )}

          {loginStep === "otp-verify" && (
            <div className="space-y-6">
              <p className="text-sm font-body text-center text-muted-foreground">
                Enter the 6-digit OTP sent to <strong>{emailOrPhone}</strong>
              </p>
              <div className="flex justify-center">
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <Button className="w-full" size="lg" onClick={handleOTPVerify} disabled={otp.length < 6}>
                Verify & Sign In
              </Button>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" className="font-body" onClick={() => { setLoginStep("credentials"); setOtp(""); }}>
                  ← Back
                </Button>
                <Button variant="link" size="sm" className="font-body" onClick={() => {
                  setOtp("");
                  toast({ title: "OTP Resent", description: `A new OTP has been sent to ${emailOrPhone}.` });
                }}>
                  Resend OTP
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
