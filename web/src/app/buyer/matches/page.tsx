"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Heart, Star, Map as MapIcon, ChevronRight, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";

interface MatchPlot {
    plot: string;
    project: string;
    builder: string;
    location: string;
    size: string;
    price: string;
    score: number;
    facing: string;
    amenities: string[];
}

export default function BuyerMatchesPage() {
    const { toast } = useToast();
    const [savedPlots, setSavedPlots] = useState<string[]>([]);
    const [matches, setMatches] = useState<MatchPlot[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load requirements first, then get matches for the first active one
        api.get('/requirements')
            .then(async (reqRes) => {
                const reqs = reqRes.data;
                const active = reqs.find((r: any) => r.status === 'Active') || reqs[0];
                if (!active) { setLoading(false); return; }
                const matchRes = await api.get(`/requirements/${active.id}/matches`);
                const data: MatchPlot[] = (matchRes.data || []).map((m: any) => ({
                    plot: m.plot?.plotNumber ?? m.plotId ?? '—',
                    project: m.plot?.project?.name ?? '—',
                    builder: m.plot?.project?.builder?.name ?? '—',
                    location: m.plot?.project?.location ?? '—',
                    size: m.plot?.areaSqft ? `${m.plot.areaSqft} sqft` : '—',
                    price: m.plot?.price ? `₹${(m.plot.price / 100000).toFixed(0)},00,000` : '—',
                    score: Math.round(m.score ?? 0),
                    facing: m.plot?.facing ?? '—',
                    amenities: [],
                }));
                setMatches(data);
            })
            .catch(() => setMatches([]))
            .finally(() => setLoading(false));
    }, []);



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
                    <div>
                        <h1 className="page-title">Plot Matches</h1>
                        <p className="page-subtitle">Ranked results based on your active requirements</p>
                    </div>
                    <Button variant="outline" className="h-12 border-border/60 rounded-xl font-bold px-6 gap-2 hover:bg-secondary/50">
                        <Filter className="h-4 w-4" /> Requirement: Hinjewadi
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {matches.map((m, i) => {
                            const key = m.plot + m.project;
                            const isSaved = savedPlots.includes(key);
                            return (
                                <motion.div
                                    layout
                                    key={key}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2.5rem] overflow-hidden group h-full flex flex-col">
                                        <CardContent className="p-8 flex-1 flex flex-col">
                                            <div className="flex items-start justify-between mb-6">
                                                <div className="space-y-1">
                                                    <p className="section-title">Plot {m.plot}</p>
                                                    <p className="label-caps">{m.project}</p>
                                                    <p className="text-xs font-medium text-primary/70">{m.builder}</p>
                                                </div>
                                                <Badge className={`rounded-xl px-4 h-8 flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest ${m.score >= 80 ? "bg-success/10 text-success border-success/20" : m.score >= 60 ? "bg-warning/10 text-warning border-warning/20" : "bg-secondary text-muted-foreground"}`}>
                                                    {m.score}% Engine Match
                                                </Badge>
                                            </div>

                                            <div className="space-y-4 mb-8">
                                                <div className="flex items-center gap-3 text-muted-foreground font-bold text-sm">
                                                    <MapPin className="h-4 w-4 text-primary" /> {m.location}
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3 text-muted-foreground font-bold text-sm text-info">
                                                        <MapIcon className="h-4 w-4" /> {m.size} · {m.facing}
                                                    </div>
                                                    <span className="font-bold text-primary text-xl tracking-tighter">{m.price}</span>
                                                </div>
                                            </div>

                                            {/* Amenities Spectrum */}
                                            <div className="flex flex-wrap gap-1.5 mb-8">
                                                {m.amenities.map((a) => (
                                                    <span key={a} className="px-2.5 py-1 rounded-lg bg-secondary/30 text-[9px] font-bold uppercase tracking-tight text-muted-foreground/80">{a}</span>
                                                ))}
                                            </div>

                                            <div className="flex gap-3 mt-auto pt-6 border-t border-border/20">
                                                <Button
                                                    className="flex-1 h-14 gradient-primary rounded-2xl font-bold text-[10px] uppercase tracking-[0.15em] shadow-xl shadow-primary/20 hover:scale-[1.03] transition-transform"
                                                    onClick={() => handleContact(m.plot, m.project)}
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
                    </AnimatePresence>
                </div>
            </div>
        </DashboardLayout>
    );
}
