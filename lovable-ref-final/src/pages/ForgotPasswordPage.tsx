import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Building2, ArrowLeft, CheckCircle, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ResetStep = "request" | "otp" | "new-password" | "success";
type ResetMode = "email" | "phone";

const ForgotPasswordPage = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<ResetStep>("request");
  const [mode, setMode] = useState<ResetMode>("phone");
  const [contact, setContact] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) {
      toast({ title: "Required", description: `Please enter your ${mode === "email" ? "email" : "phone number"}.`, variant: "destructive" });
      return;
    }
    setStep("otp");
    toast({
      title: mode === "email" ? "Reset Email Sent" : "OTP Sent",
      description: mode === "email"
        ? `Password reset instructions sent to ${contact}.`
        : `A 6-digit OTP has been sent to ${contact}.`,
    });
  };

  const handleVerifyOTP = () => {
    if (otp.length < 6) {
      toast({ title: "Invalid OTP", description: "Please enter the complete 6-digit code.", variant: "destructive" });
      return;
    }
    setStep("new-password");
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast({ title: "Weak Password", description: "Password must be at least 8 characters.", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Mismatch", description: "Passwords do not match.", variant: "destructive" });
      return;
    }
    setStep("success");
    toast({ title: "Password Reset", description: "Your password has been updated successfully." });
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
            {step === "success" ? "Password Reset!" : "Reset Password"}
          </CardTitle>
          <CardDescription className="font-body">
            {step === "request" && "Enter your registered email or phone to reset your password"}
            {step === "otp" && `Enter the verification code sent to ${contact}`}
            {step === "new-password" && "Choose a new password for your account"}
            {step === "success" && "Your password has been updated successfully"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "request" && (
            <form onSubmit={handleSendReset} className="space-y-4">
              <div className="flex gap-2 mb-2">
                <Button type="button" variant={mode === "phone" ? "default" : "outline"} size="sm" className="flex-1 gap-1.5 text-xs" onClick={() => setMode("phone")}>
                  <Phone className="h-3.5 w-3.5" /> Phone OTP
                </Button>
                <Button type="button" variant={mode === "email" ? "default" : "outline"} size="sm" className="flex-1 gap-1.5 text-xs" onClick={() => setMode("email")}>
                  <Mail className="h-3.5 w-3.5" /> Email
                </Button>
              </div>
              <div className="space-y-2">
                <Label className="font-body">{mode === "email" ? "Email Address" : "Phone Number"}</Label>
                <Input
                  type={mode === "email" ? "email" : "tel"}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={mode === "email" ? "you@example.com" : "+91 98765 43210"}
                  className="font-body"
                  required
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                {mode === "email" ? "Send Reset Link" : "Send OTP"}
              </Button>
              <div className="text-center">
                <Link to="/login" className="text-sm font-body text-primary hover:underline flex items-center justify-center gap-1">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Login
                </Link>
              </div>
            </form>
          )}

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
                Verify Code
              </Button>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" className="font-body" onClick={() => { setStep("request"); setOtp(""); }}>
                  ← Back
                </Button>
                <Button variant="link" size="sm" className="font-body" onClick={() => {
                  setOtp("");
                  toast({ title: "Code Resent", description: `A new code has been sent to ${contact}.` });
                }}>
                  Resend Code
                </Button>
              </div>
            </div>
          )}

          {step === "new-password" && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-2">
                <Label className="font-body">New Password</Label>
                <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min 8 characters" className="font-body" required minLength={8} />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Confirm Password</Label>
                <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter password" className="font-body" required />
              </div>
              <Button type="submit" className="w-full" size="lg">Reset Password</Button>
            </form>
          )}

          {step === "success" && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-light flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-emerald-medium" />
                </div>
              </div>
              <p className="text-sm font-body text-muted-foreground">You can now log in with your new password.</p>
              <Link to="/login">
                <Button className="w-full" size="lg">Go to Login</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;
