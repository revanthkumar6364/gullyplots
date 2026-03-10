"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Building2, Phone, Mail, Lock, ShieldCheck, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

export default function LoginPage() {
    const [mode, setMode] = useState<"password" | "otp">("password");
    const [role, setRole] = useState<"BUYER" | "BUILDER" | "ADMIN">("BUYER");
    const [formData, setFormData] = useState({ phone: "", password: "", otp: "" });
    const { login } = useAuth();
    const { toast } = useToast();
    const [otpLoading, setOtpLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const submissionData = {
            ...formData,
            phone: formData.phone.trim(),
            role
        };
        await login(submissionData);
    };

    const handleSendOtp = async () => {
        if (!formData.phone.trim()) {
            toast({ title: "Enter your phone or email first", variant: "destructive" });
            return;
        }
        setOtpLoading(true);
        try {
            const res = await api.post("/auth/send-otp", { identifier: formData.phone.trim() });
            toast({
                title: "OTP Sent",
                description: "Check the API terminal for your OTP code.",
            });
        } catch (err: any) {
            toast({
                title: "Failed to send OTP",
                description: err?.response?.data?.message || "Account not found.",
                variant: "destructive",
            });
        } finally {
            setOtpLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md glass-card p-8 rounded-2xl animate-fade-in">
                <div className="flex flex-col items-center mb-8">
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <Building2 className="h-8 w-8 text-accent" />
                        <span className="text-2xl font-heading font-bold">GullyPlots</span>
                    </Link>
                    <h1 className="text-2xl font-heading font-semibold text-center">Welcome Back</h1>
                    <p className="text-muted-foreground text-sm">Sign in to manage your plots</p>
                </div>

                {/* Role Selection Tabs */}
                <div className="flex p-1 bg-secondary rounded-lg mb-6">
                    {(["BUYER", "BUILDER", "ADMIN"] as const).map((r) => (
                        <button
                            key={r}
                            onClick={() => setRole(r)}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === r ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {r.charAt(0) + r.slice(1).toLowerCase()}
                        </button>
                    ))}
                </div>

                {/* Auth Mode Toggle */}
                <div className="flex justify-center gap-4 mb-8">
                    <button
                        onClick={() => setMode("password")}
                        className={`text-sm font-medium border-b-2 px-2 pb-1 transition-all ${mode === "password" ? "border-accent text-foreground" : "border-transparent text-muted-foreground"
                            }`}
                    >
                        Password
                    </button>
                    <button
                        onClick={() => setMode("otp")}
                        className={`text-sm font-medium border-b-2 px-2 pb-1 transition-all ${mode === "otp" ? "border-accent text-foreground" : "border-transparent text-muted-foreground"
                            }`}
                    >
                        OTP Login
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        {formData.phone.includes("@")
                            ? <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            : <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        }
                        <Input
                            type="text"
                            placeholder="Phone Number or Email"
                            className="pl-10"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                        />
                    </div>

                    {mode === "password" ? (
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="password"
                                placeholder="Password"
                                className="pl-10"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <div className="relative">
                                <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    className="pl-10 text-center tracking-widest font-mono"
                                    maxLength={6}
                                    value={formData.otp}
                                    onChange={(e) => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, "") })}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full text-xs gap-2"
                                onClick={handleSendOtp}
                                disabled={otpLoading}
                            >
                                <RefreshCw className={`h-3 w-3 ${otpLoading ? "animate-spin" : ""}`} />
                                {otpLoading ? "Sending..." : "Send OTP"}
                            </Button>
                        </div>
                    )}

                    <Button type="submit" className="w-full gradient-primary font-body font-semibold">
                        Sign In
                    </Button>
                </form>

                <div className="mt-8 pt-6 border-t border-border flex flex-col items-center gap-4">
                    <Link href="/auth/forgot" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                        Forgot Password?
                    </Link>
                    <p className="text-sm text-muted-foreground text-center">
                        Don't have an account?{" "}
                        <Link href="/auth/register" className="text-accent font-semibold hover:underline">
                            Register Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
