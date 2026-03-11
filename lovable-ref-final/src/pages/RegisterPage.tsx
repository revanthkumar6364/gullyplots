import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, User, ArrowLeft, CheckCircle, Phone } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

type RegStep = "details" | "otp" | "success";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get("role") as UserRole) || "buyer";
  const { register } = useAuth();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole>(initialRole === "admin" ? "buyer" : initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<RegStep>("details");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !password.trim()) {
      toast({ title: "Missing Fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      toast({ title: "Invalid Phone", description: "Please enter a valid 10-digit phone number.", variant: "destructive" });
      return;
    }
    setOtpSent(true);
    setStep("otp");
    toast({ title: "OTP Sent", description: `A 6-digit OTP has been sent to ${phone}.` });
  };

  const handleVerifyOTP = () => {
    if (otp.length < 6) {
      toast({ title: "Invalid OTP", description: "Please enter the complete 6-digit OTP.", variant: "destructive" });
      return;
    }
    // Demo: accept any 6-digit OTP
    register({ name, email, phone, role });
    setStep("success");
    toast({
      title: role === "builder" ? "Registration Submitted" : "Account Created",
      description: role === "builder"
        ? "Your account is pending admin approval. You'll be notified once approved."
        : "Your account has been created successfully!",
    });
  };

  const handleResendOTP = () => {
    setOtp("");
    toast({ title: "OTP Resent", description: `A new OTP has been sent to ${phone}.` });
  };

  const handleGoToDashboard = () => {
    if (role === "builder") navigate("/builder");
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
          <CardTitle className="font-heading text-2xl">
            {step === "details" && "Create Account"}
            {step === "otp" && "Verify Phone"}
            {step === "success" && (role === "builder" ? "Pending Approval" : "Welcome!")}
          </CardTitle>
          <CardDescription className="font-body">
            {step === "details" && "Join GullyPlots today"}
            {step === "otp" && `Enter the 6-digit OTP sent to ${phone}`}
            {step === "success" && (role === "builder" ? "Your builder account is under review" : "Your account is ready")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Step 1: Details */}
          {step === "details" && (
            <>
              <Tabs value={role} onValueChange={(v) => setRole(v as UserRole)} className="mb-6">
                <TabsList className="grid grid-cols-2 w-full">
                  <TabsTrigger value="buyer" className="gap-1.5 font-body">
                    <User className="h-3.5 w-3.5" /> Buyer
                  </TabsTrigger>
                  <TabsTrigger value="builder" className="gap-1.5 font-body">
                    <Building2 className="h-3.5 w-3.5" /> Builder
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              <form onSubmit={handleSendOTP} className="space-y-4">
                <div className="space-y-2">
                  <Label className="font-body">{role === "builder" ? "Company Name" : "Full Name"} *</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={role === "builder" ? "Skyline Developers" : "Rahul Sharma"} className="font-body" required />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Phone Number * <span className="text-xs text-muted-foreground">(OTP will be sent)</span></Label>
                  <div className="flex gap-2">
                    <Input value="+91" disabled className="w-16 font-body text-center" />
                    <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" className="font-body flex-1" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Email <span className="text-xs text-muted-foreground">(optional)</span></Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Password *</Label>
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 characters" className="font-body" required minLength={8} />
                </div>
                {role === "builder" && (
                  <div className="p-3 rounded-lg bg-amber-light border border-accent/20">
                    <p className="text-xs font-body text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> Builder accounts require admin approval. You'll be able to access your dashboard once approved.
                    </p>
                  </div>
                )}
                <Button type="submit" className="w-full gap-2" size="lg">
                  <Phone className="h-4 w-4" /> Send OTP & Verify
                </Button>
                <div className="text-center">
                  <Link to="/login" className="text-sm font-body text-primary hover:underline">Already have an account? Sign in</Link>
                </div>
              </form>
            </>
          )}

          {/* Step 2: OTP Verification */}
          {step === "otp" && (
            <div className="space-y-6">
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
              <Button className="w-full" size="lg" onClick={handleVerifyOTP} disabled={otp.length < 6}>
                Verify & Create Account
              </Button>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" className="gap-1 font-body" onClick={() => setStep("details")}>
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </Button>
                <Button variant="link" size="sm" className="font-body" onClick={handleResendOTP}>
                  Resend OTP
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step === "success" && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${role === "builder" ? "bg-amber-light" : "bg-emerald-light"}`}>
                  <CheckCircle className={`h-8 w-8 ${role === "builder" ? "text-accent" : "text-emerald-medium"}`} />
                </div>
              </div>
              {role === "builder" ? (
                <div className="space-y-2">
                  <p className="font-body text-sm text-muted-foreground">
                    Your registration is complete. An admin will review and approve your account.
                    You'll receive a notification once approved.
                  </p>
                  <div className="p-3 rounded-lg bg-secondary">
                    <p className="text-xs font-body"><strong>Account Status:</strong> Pending Approval</p>
                  </div>
                </div>
              ) : (
                <p className="font-body text-sm text-muted-foreground">
                  Your phone has been verified and your account is active. Start exploring plots!
                </p>
              )}
              <Button className="w-full" size="lg" onClick={handleGoToDashboard}>
                {role === "builder" ? "Go to Dashboard (Preview)" : "Start Exploring"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
