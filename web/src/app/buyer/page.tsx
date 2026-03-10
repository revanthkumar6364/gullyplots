"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Grid3X3, Heart, Bell, Plus, Star, Map as MapIcon, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import Link from "next/link";

const topMatches = [
    { plot: "A-12", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1200 sqft", price: "₹24,00,000", score: 92, facing: "East" },
    { plot: "B-05", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1500 sqft", price: "₹30,00,000", score: 85, facing: "North" },
    { plot: "B-01", project: "Sunrise Heights", location: "Wagholi, Pune", size: "1800 sqft", price: "₹36,00,000", score: 78, facing: "South" },
];

export default function BuyerDashboardPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [savedPlots, setSavedPlots] = useState<string[]>([]);

    const handleContact = (plot: string, project: string) => {
        toast({ title: "Intelligence Shared", description: `Your interest in Plot ${plot} (${project}) has been successfully matched with the builder.` });
    };

    const handleSave = (plotKey: string) => {
        if (savedPlots.includes(plotKey)) {
            setSavedPlots(savedPlots.filter((p) => p !== plotKey));
            toast({ title: "Preference Removed", description: "This plot has been de-prioritized from your saved list." });
        } else {
            setSavedPlots([...savedPlots, plotKey]);
            toast({ title: "Preference Locked", description: "This plot is now tracked in your saved collection." });
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <h1 className="page-title">Buyer Dashboard</h1>
                        <p className="page-subtitle">Your land acquisition journey, {user?.name}</p>
                    </motion.div>
                    <Link href="/buyer/requirements">
                        <Button className="gradient-primary h-14 px-8 rounded-2xl font-bold text-md gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                            <Plus className="h-6 w-6" /> Deploy New Requirement
                        </Button>
                    </Link>
                </div>

                {/* Tactical Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: "Active Nodes", value: "2", icon: MapPin, color: "primary" },
                        { label: "Engine Matches", value: "14", icon: Grid3X3, color: "accent" },
                        { label: "Saved Assets", value: savedPlots.length || "5", icon: Heart, color: "destructive" },
                        { label: "System Alerts", value: "3", icon: Bell, color: "warning" },
                    ].map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-border/50 hover:border-border transition-all group hover:shadow-2xl hover:shadow-secondary/20 rounded-[2rem] overflow-hidden">
                                <CardContent className="p-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-2xl bg-${s.color === "primary" ? "primary" : s.color}/10`}>
                                            <s.icon className={`h-6 w-6 text-${s.color === "primary" ? "primary" : s.color}`} />
                                        </div>
                                        <ChevronRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                    </div>
                                    <p className="stat-number">{s.value}</p>
                                    <p className="label-caps mt-2">{s.label}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Intelligence Matches */}
                <div>
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <Star className="h-6 w-6 text-primary" />
                            </div>
                            <h2 className="text-2xl font-heading font-bold tracking-tight">Prime Match Directives</h2>
                        </div>
                        <Link href="/buyer/matches" className="text-sm font-bold uppercase tracking-widest text-primary hover:underline underline-offset-8">
                            View Full Analysis
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {topMatches.map((match, i) => {
                            const key = match.plot + match.project;
                            const isSaved = savedPlots.includes(key);
                            return (
                                <motion.div
                                    key={key}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                >
                                    <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2.5rem] overflow-hidden group">
                                        <CardContent className="p-8">
                                            <div className="flex items-start justify-between mb-6">
                                                <div>
                                                    <h3 className="font-heading font-bold text-2xl text-foreground">Plot {match.plot}</h3>
                                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">{match.project}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <Badge className="bg-success/10 text-success border-success/20 font-bold h-8 px-4 rounded-xl text-[10px] uppercase tracking-widest">
                                                        {match.score}% Neural Match
                                                    </Badge>
                                                    <span className="font-bold text-primary text-xl tracking-tighter">{match.price}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-4 mb-8">
                                                <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                    <MapPin className="h-4 w-4 text-primary" /> {match.location}
                                                </div>
                                                <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                    <MapIcon className="h-4 w-4 text-primary" /> {match.size} · {match.facing} Facing
                                                </div>
                                            </div>

                                            <div className="flex gap-3 pt-4 border-t border-border/40">
                                                <Button
                                                    className="flex-1 h-14 gradient-primary rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                                                    onClick={() => handleContact(match.plot, match.project)}
                                                >
                                                    Contact Builder
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className={`h-14 w-14 rounded-2xl transition-all ${isSaved ? "bg-destructive text-white border-destructive" : "border-border/60 hover:bg-destructive/10 hover:text-destructive"}`}
                                                    onClick={() => handleSave(key)}
                                                >
                                                    <Heart className={`h-6 w-6 ${isSaved ? "fill-current" : ""}`} />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
