"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, Phone, Mail, ShieldCheck, Lock, CheckCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

type Step = "identifier" | "otp" | "newPassword" | "success";

export default function ForgotPasswordPage() {
    const router = useRouter();
    const { toast } = useToast();

    const [step, setStep] = useState<Step>("identifier");
    const [identifier, setIdentifier] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    /* ── Step 1: Send OTP ─────────────────────────────── */
    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!identifier.trim()) return;
        setLoading(true);
        try {
            const res = await api.post("/auth/send-otp", { identifier: identifier.trim() });
            toast({
                title: "OTP Sent",
                description: "Check the API terminal for your OTP code.",
            });
            setStep("otp");
        } catch (err: any) {
            toast({
                title: "Error",
                description: err?.response?.data?.message || "Account not found. Please check your phone/email.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    /* ── Step 2: Verify OTP ──────────────────────────── */
    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length !== 6) {
            toast({ title: "Enter 6-digit OTP", variant: "destructive" });
            return;
        }
        setStep("newPassword");
    };

    /* ── Step 3: Reset Password ──────────────────────── */
    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast({ title: "Passwords don't match", variant: "destructive" });
            return;
        }
        if (newPassword.length < 6) {
            toast({ title: "Password must be at least 6 characters", variant: "destructive" });
            return;
        }
        setLoading(true);
        try {
            await api.post("/auth/reset-password", {
                identifier: identifier.trim(),
                otp,
                newPassword,
            });
            setStep("success");
        } catch (err: any) {
            toast({
                title: "Reset Failed",
                description: err?.response?.data?.message || "Invalid or expired OTP.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md glass-card p-8 rounded-2xl animate-fade-in">

                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <Building2 className="h-8 w-8 text-accent" />
                        <span className="text-2xl font-heading font-bold">GullyPlots</span>
                    </Link>
                    <h1 className="page-title text-center">
                        {step === "success" ? "Password Reset!" : "Forgot Password"}
                    </h1>
                    <p className="page-subtitle text-center">
                        {step === "identifier" && "Enter your registered phone number or email"}
                        {step === "otp" && `OTP sent to ${identifier}`}
                        {step === "newPassword" && "Set your new password"}
                        {step === "success" && "Your password has been updated successfully"}
                    </p>
                </div>

                {/* ── Step 1: Enter Phone/Email ── */}
                {step === "identifier" && (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                        <div className="relative">
                            {identifier.includes("@")
                                ? <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                : <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            }
                            <Input
                                type="text"
                                placeholder="Phone number or Email"
                                className="pl-10"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                required
                                autoFocus
                            />
                        </div>
                        <Button type="submit" className="w-full gradient-primary font-semibold" disabled={loading}>
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </Button>
                    </form>
                )}

                {/* ── Step 2: Enter OTP ── */}
                {step === "otp" && (
                    <form onSubmit={handleVerifyOtp} className="space-y-4">

                        <div className="relative">
                            <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                className="pl-10 text-center tracking-widest font-mono text-lg"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                                required
                                autoFocus
                            />
                        </div>
                        <Button type="submit" className="w-full gradient-primary font-semibold">
                            Verify OTP
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            className="w-full text-sm text-muted-foreground gap-2"
                            onClick={() => { setStep("identifier"); setOtp(""); }}
                        >
                            <RefreshCw className="h-3 w-3" /> Resend OTP
                        </Button>
                    </form>
                )}

                {/* ── Step 3: New Password ── */}
                {step === "newPassword" && (
                    <form onSubmit={handleResetPassword} className="space-y-4">
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="password"
                                placeholder="New Password"
                                className="pl-10"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                autoFocus
                                minLength={6}
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="password"
                                placeholder="Confirm New Password"
                                className="pl-10"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>
                        <Button type="submit" className="w-full gradient-primary font-semibold" disabled={loading}>
                            {loading ? "Resetting..." : "Reset Password"}
                        </Button>
                    </form>
                )}

                {/* ── Step 4: Success ── */}
                {step === "success" && (
                    <div className="text-center space-y-6">
                        <div className="flex justify-center">
                            <div className="h-20 w-20 bg-success/10 rounded-full flex items-center justify-center">
                                <CheckCircle className="h-10 w-10 text-success" />
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            You can now sign in with your new password.
                        </p>
                        <Button
                            className="w-full gradient-primary font-semibold"
                            onClick={() => router.push("/auth/login")}
                        >
                            Go to Login
                        </Button>
                    </div>
                )}

                {/* Back link */}
                {step !== "success" && (
                    <div className="mt-6 text-center">
                        <Link
                            href="/auth/login"
                            className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center justify-center gap-1"
                        >
                            <ArrowLeft className="h-3 w-3" /> Back to Login
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
