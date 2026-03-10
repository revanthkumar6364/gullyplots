"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Building2, User, Phone, Mail, Lock, CheckCircle2 } from "lucide-react";
import Link from "next/link";

type Step = "role" | "details" | "otp" | "success";

export default function RegisterPage() {
    const [step, setStep] = useState<Step>("role");
    const [role, setRole] = useState<"BUYER" | "BUILDER" | "ADMIN">("BUYER");
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", password: "", otp: "" });
    const { register } = useAuth();

    const handleNext = () => {
        if (step === "role") setStep("details");
        else if (step === "details") setStep("otp");
        else if (step === "otp") setStep("success");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step === "otp") {
            const submissionData = {
                ...formData,
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                role
            };
            await register(submissionData);
            setStep("success");
        } else {
            handleNext();
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-lg glass-card p-8 rounded-2xl">
                <div className="flex flex-col items-center mb-10">
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <Building2 className="h-8 w-8 text-accent" />
                        <span className="text-2xl font-heading font-bold">GullyPlots</span>
                    </Link>
                    <div className="flex items-center gap-4 w-full max-w-xs justify-between relative mt-4">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 -z-10" />
                        {(["role", "details", "otp", "success"] as const).map((s, i) => (
                            <div
                                key={s}
                                className={`h-8 w-8 rounded-full flex items-center justify-center border-2 transition-all ${step === s ? "bg-accent border-accent text-white" : "bg-background border-border"
                                    }`}
                            >
                                {i + 1}
                            </div>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {step === "role" && (
                        <div className="grid grid-cols-2 gap-4 animate-fade-in">
                            <button
                                type="button"
                                onClick={() => setRole("BUYER")}
                                className={`p-6 rounded-xl border-2 flex flex-col items-center gap-4 transition-all ${role === "BUYER" ? "border-accent bg-accent/5 ring-4 ring-accent/10" : "border-border hover:border-accent/40"
                                    }`}
                            >
                                <div className={`h-12 w-12 rounded-full flex items-center justify-center ${role === "BUYER" ? "bg-accent text-white" : "bg-secondary"}`}>
                                    <User className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading font-semibold">I am a Buyer</h3>
                                <p className="text-xs text-muted-foreground text-center">Looking for plots to buy or invest</p>
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("BUILDER")}
                                className={`p-6 rounded-xl border-2 flex flex-col items-center gap-4 transition-all ${role === "BUILDER" ? "border-accent bg-accent/5 ring-4 ring-accent/10" : "border-border hover:border-accent/40"
                                    }`}
                            >
                                <div className={`h-12 w-12 rounded-full flex items-center justify-center ${role === "BUILDER" ? "bg-accent text-white" : "bg-secondary"}`}>
                                    <Building2 className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading font-semibold">I am a Builder</h3>
                                <p className="text-xs text-muted-foreground text-center">Want to list my projects and plots</p>
                            </button>
                        </div>
                    )}

                    {step === "details" && (
                        <div className="space-y-4 animate-fade-in">
                            <Input
                                placeholder={role === "BUILDER" ? "Company/Builder Name" : "Full Name"}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <Input
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                            <Input
                                placeholder="Email Address (Optional)"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                            <Input
                                placeholder="Password (Min 8 characters)"
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    )}

                    {step === "otp" && (
                        <div className="space-y-4 text-center animate-fade-in">
                            <p className="text-sm text-muted-foreground">We've sent a 6-digit verification code to <span className="text-foreground font-semibold">{formData.phone}</span></p>
                            <Input
                                className="text-center text-2xl tracking-[1em] h-14"
                                maxLength={6}
                                value={formData.otp}
                                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                                required
                            />
                            <button type="button" className="text-xs text-accent font-semibold hover:underline">Resend OTP</button>
                        </div>
                    )}

                    {step === "success" && (
                        <div className="text-center py-8 animate-fade-in">
                            <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
                            <h2 className="text-2xl font-heading font-bold mb-2">Registration Complete!</h2>
                            <p className="text-muted-foreground">
                                {role === "BUILDER"
                                    ? "Your account is sent to Admin for approval. You'll be notified soon."
                                    : "Start searching for your dream plot now."}
                            </p>
                            <Button asChild className="mt-8 gradient-primary w-full">
                                <Link href={role === "BUILDER" ? "/builder" : "/buyer"}>
                                    {role === "BUILDER" ? "Go to Dashboard" : "Start Searching"}
                                </Link>
                            </Button>
                        </div>
                    )}

                    {step !== "success" && (
                        <div className="flex gap-4">
                            {step !== "role" && (
                                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(step === "details" ? "role" : "details")}>
                                    Back
                                </Button>
                            )}
                            <Button type="submit" className="flex-1 gradient-primary">
                                {step === "otp" ? "Verify & Register" : "Continue"}
                            </Button>
                        </div>
                    )}
                </form>

                {step === "role" && (
                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="text-accent font-semibold hover:underline">
                            Log In
                        </Link>
                    </p>
                )}
            </div>
        </div>
    );
}
