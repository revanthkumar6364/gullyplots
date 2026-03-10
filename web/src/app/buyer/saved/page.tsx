"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Trash2, Heart, ArrowRight, Map as MapIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const initialSaved = [
    { plot: "A-12", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1200 sqft", price: "₹24,00,000", score: 92, facing: "East" },
    { plot: "B-01", project: "Sunrise Heights", location: "Wagholi, Pune", size: "1800 sqft", price: "₹36,00,000", score: 78, facing: "South" },
];

export default function BuyerSavedPage() {
    const [saved, setSaved] = useState(initialSaved);
    const { toast } = useToast();

    const handleRemove = (plot: string, project: string) => {
        setSaved(saved.filter((s) => !(s.plot === plot && s.project === project)));
        toast({ title: "Asset De-prioritized", description: `Plot ${plot} removed from your persistent watchlist.` });
    };

    const handleContact = (plot: string, project: string) => {
        toast({ title: "Intelligence Shared", description: `Your interest in Plot ${plot} (${project}) has been successfully matched with the builder.` });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Persistent Watchlist</h1>
                        <p className="text-muted-foreground font-bold text-lg">Your high-priority assets queued for acquisition</p>
                    </div>
                    <Link href="/buyer/search">
                        <Button className="h-12 border-border/60 rounded-xl font-bold px-6 gap-2 hover:bg-secondary/50 transition-all font-heading text-[10px] uppercase tracking-widest border-2">
                            Discover More Assets <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                {saved.length === 0 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-40 space-y-8">
                        <div className="h-32 w-32 bg-secondary/30 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-dashed border-primary/20">
                            <Heart className="h-14 w-14 text-muted-foreground/20" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-heading font-bold text-muted-foreground/60">Watchlist Empty</h3>
                            <p className="text-muted-foreground font-medium max-w-xs mx-auto">Your asset queue is silent. Execute a search to populate your strategic watchlist.</p>
                        </div>
                        <Link href="/buyer/search" className="inline-block">
                            <Button className="gradient-primary h-14 px-10 rounded-2xl font-bold tracking-widest">
                                INITIALIZE DISCOVERY
                            </Button>
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                        <AnimatePresence mode="popLayout">
                            {saved.map((m, i) => (
                                <motion.div
                                    layout
                                    key={m.plot + m.project}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2.5rem] overflow-hidden group">
                                        <CardContent className="p-8">
                                            <div className="flex items-start justify-between mb-6">
                                                <div className="space-y-1">
                                                    <h3 className="font-heading font-bold text-2xl text-foreground">Plot {m.plot}</h3>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{m.project}</p>
                                                </div>
                                                <Badge className="bg-success/10 text-success border-success/20 font-bold h-8 px-4 rounded-xl text-[10px] uppercase tracking-widest">
                                                    {m.score}% Engine Match
                                                </Badge>
                                            </div>

                                            <div className="space-y-4 mb-8">
                                                <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                    <MapPin className="h-4 w-4 text-primary" /> {m.location}
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                        <MapIcon className="h-4 w-4 text-info" /> {m.size} · {m.facing}
                                                    </div>
                                                    <span className="font-bold text-primary text-xl tracking-tighter">{m.price}</span>
                                                </div>
                                            </div>

                                            <div className="flex gap-3 pt-4 border-t border-border/40">
                                                <Button
                                                    className="flex-1 h-14 gradient-primary rounded-2xl font-bold text-[10px] uppercase tracking-[0.15em] shadow-xl shadow-primary/20 hover:scale-[1.03] transition-transform"
                                                    onClick={() => handleContact(m.plot, m.project)}
                                                >
                                                    Contact Builder
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    className="h-14 w-14 rounded-2xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all flex items-center justify-center p-0"
                                                    onClick={() => handleRemove(m.plot, m.project)}
                                                >
                                                    <Trash2 className="h-6 w-6" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
