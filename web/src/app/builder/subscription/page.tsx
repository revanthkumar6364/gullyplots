"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Rocket, CheckCircle2, ArrowRight, CreditCard, History } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Standard Growth",
        price: "4,999",
        duration: "/mo",
        description: "Ideal for individual builders and small firms starting their digital journey.",
        features: ["5 Active Projects", "50 Plot Listings", "20 Premium Leads/mo", "Basic Analytics"],
        icon: Shield,
        color: "primary",
        current: true
    },
    {
        name: "Professional Matrix",
        price: "12,999",
        duration: "/mo",
        description: "Scale your sales with unlimited projects and professional lead management.",
        features: ["Unlimited Projects", "500 Plot Listings", "100 Premium Leads/mo", "Advanced Market Analytics", "Priority Support"],
        icon: Rocket,
        color: "accent",
        current: false
    }
];

export default function BuilderSubscriptionPage() {
    const { toast } = useToast();
    const [activePlan, setActivePlan] = useState("Standard Growth");

    const handleUpgrade = (planName: string) => {
        toast({ title: "Order Initialized", description: `Transitioning to ${planName} framework. Redirecting to payment gateway...` });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Growth Ecosystem</h1>
                        <p className="text-muted-foreground font-medium text-lg">Manage your commercial subscription and lead credits</p>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-3xl bg-secondary/20 border border-border/50">
                        <CreditCard className="h-6 w-6 text-primary" />
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Available Credits</p>
                            <p className="text-xl font-bold text-foreground">12 Units</p>
                        </div>
                    </div>
                </div>

                {/* Pricing Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className={`relative h-full border-2 rounded-[2.5rem] overflow-hidden flex flex-col transition-all duration-500 hover:shadow-3xl ${plan.current ? "border-primary/50 shadow-2xl shadow-primary/5" : "border-border/40"}`}>
                                {plan.current && (
                                    <div className="absolute top-0 right-0 p-8">
                                        <Badge className="bg-primary text-white font-bold text-[10px] uppercase tracking-widest px-4 h-8 rounded-full">Active Architecture</Badge>
                                    </div>
                                )}
                                <CardHeader className="p-10 pb-6">
                                    <div className={`h-16 w-16 rounded-2xl bg-${plan.color === "primary" ? "primary" : plan.color}/10 flex items-center justify-center mb-6`}>
                                        <plan.icon className={`h-8 w-8 text-${plan.color === "primary" ? "primary" : plan.color}`} />
                                    </div>
                                    <CardTitle className="text-3xl font-heading font-bold tracking-tight">{plan.name}</CardTitle>
                                    <div className="flex items-baseline gap-1 mt-4">
                                        <span className="text-5xl font-bold tracking-tighter">₹{plan.price}</span>
                                        <span className="text-muted-foreground font-bold">{plan.duration}</span>
                                    </div>
                                    <CardDescription className="text-md font-medium text-muted-foreground mt-4 leading-relaxed">
                                        {plan.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="p-10 pt-0 flex-1 flex flex-col">
                                    <div className="space-y-4 mb-10">
                                        {plan.features.map((feature) => (
                                            <div key={feature} className="flex items-start gap-3">
                                                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                                                <span className="text-md font-bold text-foreground/80">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <Button
                                        onClick={() => handleUpgrade(plan.name)}
                                        disabled={plan.current}
                                        className={`mt-auto h-16 rounded-2xl text-lg font-bold transition-all gap-2 shadow-xl ${plan.current ? "bg-secondary text-muted-foreground cursor-default" : "gradient-primary shadow-primary/20 hover:scale-105"}`}
                                    >
                                        {plan.current ? "Current Deployed Logic" : "Execute Upgrade"} {!plan.current && <ArrowRight className="h-6 w-6" />}
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Transaction History */}
                <Card className="rounded-[2.5rem] border-border/40 shadow-sm overflow-hidden">
                    <CardHeader className="p-10 border-b border-border/40 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="font-heading text-2xl font-bold">Fiscal History</CardTitle>
                            <p className="text-muted-foreground font-bold mt-1">Audit log of your financial transactions</p>
                        </div>
                        <Button variant="ghost" className="font-bold text-xs uppercase tracking-widest gap-2">
                            <History className="h-4 w-4" /> Export Ledger
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="p-10 flex items-center justify-center text-center">
                            <div className="space-y-4">
                                <div className="h-20 w-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto opacity-40">
                                    <Zap className="h-10 w-10 text-muted-foreground" />
                                </div>
                                <h4 className="text-xl font-heading font-bold text-muted-foreground">Historical Logs are Syncing</h4>
                                <p className="text-muted-foreground font-medium max-w-sm">No transaction events detected on this account since the current cycle started.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
