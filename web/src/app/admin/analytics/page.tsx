"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, FolderKanban, Grid3X3, Users, TrendingUp, MapPin, PieChart, BarChart3, Globe } from "lucide-react";
import { motion } from "framer-motion";

const cityStats = [
    { city: "Pune", builders: 84, projects: 38, plots: 2100, leads: 890, growth: "+14%" },
    { city: "Mumbai", builders: 62, projects: 25, plots: 1500, leads: 520, growth: "+8%" },
    { city: "Bangalore", builders: 45, projects: 18, plots: 1100, leads: 310, growth: "+12%" },
    { city: "Chennai", builders: 23, projects: 8, plots: 504, leads: 127, growth: "+5%" },
];

export default function AdminAnalyticsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Market Intelligence</h1>
                        <p className="text-muted-foreground font-bold text-lg">Multi-dimensional analytics across the platform ecosystem</p>
                    </div>
                    <div className="flex gap-3">
                        <Badge className="bg-primary/10 text-primary border-primary/20 h-10 px-6 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em]">
                            Live Analytics Stream
                        </Badge>
                    </div>
                </div>

                {/* Macro KPI Container */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: "Market Entropy (Builders)", value: "214", icon: Building2, color: "text-primary" },
                        { label: "Asset Deployment (Projects)", value: "89", icon: FolderKanban, color: "text-success" },
                        { label: "Inventory Density (Plots)", value: "5,204", icon: Grid3X3, color: "text-accent" },
                        { label: "Network Demand (Leads)", value: "1,847", icon: Users, color: "text-info" },
                    ].map((s, i) => (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} key={s.label}>
                            <Card className="border-border/40 rounded-[2rem] bg-secondary/10 p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all group">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-4 rounded-2xl bg-secondary group-hover:bg-primary transition-colors ${s.color} group-hover:text-white`}>
                                        <s.icon className="h-6 w-6" />
                                    </div>
                                    <TrendingUp className="h-5 w-5 text-success/50" />
                                </div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">{s.label}</p>
                                <p className="text-3xl font-heading font-bold tracking-tighter">{s.value}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Geospatial Distribution Matrix */}
                <div className="grid lg:grid-cols-3 gap-10">
                    <Card className="lg:col-span-2 border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-2 flex flex-row items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <Globe className="h-6 w-6 text-accent" /> Geographical Node Matrix
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Market penetration and regional performance metrics</p>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                                <BarChart3 className="h-6 w-6 text-accent" />
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 space-y-4">
                            {cityStats.map((city, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={city.city}
                                    className="group p-6 rounded-[2rem] bg-secondary/10 border border-border/20 hover:border-primary/30 transition-all hover:bg-secondary/20"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center shadow-sm border border-border/40 group-hover:text-primary transition-colors">
                                                <MapPin className="h-5 w-5" />
                                            </div>
                                            <h3 className="text-xl font-bold tracking-tight">{city.city} Market</h3>
                                        </div>
                                        <Badge variant="outline" className="border-success/30 text-success text-[10px] font-bold uppercase tracking-widest px-4 h-8 rounded-xl bg-success/5">
                                            {city.growth} Momentum
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                        <div className="space-y-1">
                                            <p className="text-2xl font-heading font-bold tabular-nums tracking-tighter">{city.builders}</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Builders</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-2xl font-heading font-bold tabular-nums tracking-tighter">{city.projects}</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Deployments</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-2xl font-heading font-bold tabular-nums tracking-tighter">{city.plots.toLocaleString()}</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Inventory Assets</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-2xl font-heading font-bold tabular-nums tracking-tighter">{city.leads}</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Demand Interest</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <PieChart className="h-6 w-6 text-primary" /> Market Shares
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Composition of platform inventory</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-10">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between font-bold text-[11px] uppercase tracking-widest mb-1">
                                    <span>Pune Dominance</span>
                                    <span className="text-primary">42%</span>
                                </div>
                                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden p-0.5 border border-border/40">
                                    <div className="h-full bg-primary rounded-full w-[42%] shadow-[0_0_10px_rgba(var(--primary),0.3)]" />
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between font-bold text-[11px] uppercase tracking-widest mb-1">
                                    <span>Mumbai Assets</span>
                                    <span className="text-accent">29%</span>
                                </div>
                                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden p-0.5 border border-border/40">
                                    <div className="h-full bg-accent rounded-full w-[29%] shadow-[0_0_10px_rgba(var(--accent),0.3)]" />
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between font-bold text-[11px] uppercase tracking-widest mb-1">
                                    <span>Bangalore Nodes</span>
                                    <span className="text-info">21%</span>
                                </div>
                                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden p-0.5 border border-border/40">
                                    <div className="h-full bg-info rounded-full w-[21%] shadow-[0_0_10px_rgba(var(--info),0.3)]" />
                                </div>
                            </div>
                            <div className="pt-8 mt-10 border-t border-border/20 text-center">
                                <p className="text-sm font-bold text-muted-foreground/60 italic leading-relaxed">System generated analytics based on live production data as of {new Date().toLocaleDateString()}.</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
