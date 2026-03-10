"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, X, ListTodo, Map as MapIcon, Database, ArrowRight, Settings2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const initialAmenities = ["Club House", "Swimming Pool", "Garden", "Park", "Security", "Water Supply", "Gymnasium", "Children's Play Area", "Jogging Track", "Temple"];

const initialLocations = [
    { city: "Pune", areas: [{ name: "Hinjewadi", microAreas: ["Phase 1", "Phase 2", "Phase 3"] }, { name: "Wagholi", microAreas: ["Central", "East"] }, { name: "Kharadi", microAreas: ["EON IT Park", "Zensar"] }] },
    { city: "Mumbai", areas: [{ name: "Andheri", microAreas: ["East", "West"] }, { name: "Thane", microAreas: ["Ghodbunder Road", "Pokhran Road"] }] },
    { city: "Bangalore", areas: [{ name: "Whitefield", microAreas: ["ITPL", "Brookefield"] }] },
];

export default function AdminMastersPage() {
    const [amenities, setAmenities] = useState(initialAmenities);
    const [newAmenity, setNewAmenity] = useState("");
    const { toast } = useToast();

    const addAmenity = () => {
        if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
            setAmenities([...amenities, newAmenity.trim()]);
            setNewAmenity("");
            toast({ title: "Parameter Added", description: `"${newAmenity}" injected into global amenity matrix.` });
        }
    };

    const removeAmenity = (a: string) => {
        setAmenities(amenities.filter((x) => x !== a));
        toast({ title: "Parameter Purged", description: `"${a}" removed from global amenity matrix.` });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">System Master Data</h1>
                        <p className="text-muted-foreground font-bold text-lg">Manage global parameters, amenities, and location nodes</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="h-12 border-border/60 rounded-xl font-bold px-6 gap-2 hover:bg-secondary/50">
                            <Database className="h-4 w-4" /> Global Registry
                        </Button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 pb-20">
                    {/* Amenity Matrix governance */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <ListTodo className="h-6 w-6 text-primary" /> Amenity Matrix Governance
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Platform-wide standard features for plot registry</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-8">
                            <div className="flex gap-4">
                                <Input
                                    value={newAmenity}
                                    onChange={(e) => setNewAmenity(e.target.value)}
                                    placeholder="Identify new amenity node..."
                                    className="h-14 rounded-2xl border-border/40 font-bold tracking-tight bg-secondary/10 px-6 focus:ring-primary/20"
                                    onKeyDown={(e) => e.key === "Enter" && addAmenity()}
                                />
                                <Button className="h-14 aspect-square rounded-2xl gradient-primary shadow-lg shadow-primary/20" onClick={addAmenity}>
                                    <Plus className="h-6 w-6" />
                                </Button>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <AnimatePresence mode="popLayout">
                                    {amenities.map((a) => (
                                        <motion.div
                                            layout
                                            key={a}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                        >
                                            <Badge
                                                variant="secondary"
                                                className="group h-12 px-5 rounded-xl border border-border/60 bg-background hover:bg-secondary hover:border-primary/40 transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"
                                            >
                                                {a}
                                                <X
                                                    className="h-4 w-4 cursor-pointer text-muted-foreground/40 group-hover:text-destructive transition-colors"
                                                    onClick={() => removeAmenity(a)}
                                                />
                                            </Badge>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location Node Hierarchy */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden group">
                        <CardHeader className="p-10 pb-2 flex flex-row items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <MapIcon className="h-6 w-6 text-accent" /> Location Node Hierarchy
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Regional geography and micro-market mapping</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-accent/10 hover:text-accent">
                                <Settings2 className="h-6 w-6" />
                            </Button>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-6">
                            <div className="space-y-6">
                                {initialLocations.map((loc, idx) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        key={loc.city}
                                        className="p-6 rounded-[2rem] bg-secondary/10 border border-border/20 group/loc"
                                    >
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="h-8 w-1 bg-accent rounded-full" />
                                            <h3 className="font-heading font-bold text-xl tracking-tighter uppercase">{loc.city} Operations</h3>
                                        </div>
                                        <div className="space-y-5 pl-5 border-l border-border/40 ml-0.5">
                                            {loc.areas.map((area) => (
                                                <div key={area.name} className="space-y-3">
                                                    <div className="flex items-center gap-2 group/area">
                                                        <ArrowRight className="h-3 w-3 text-muted-foreground/40 group-hover/area:translate-x-1 transition-transform" />
                                                        <p className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">{area.name}</p>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2 pl-5">
                                                        {area.microAreas.map((ma) => (
                                                            <Badge key={ma} variant="outline" className="border-border/60 rounded-lg text-[9px] font-bold uppercase tracking-tight bg-background/50 scale-95 hover:scale-100 transition-transform">
                                                                {ma}
                                                            </Badge>
                                                        ))}
                                                        <Button variant="ghost" className="h-6 px-3 rounded-lg text-[8px] font-bold uppercase tracking-widest text-primary hover:bg-primary/10 gap-1 p-0">
                                                            <Plus className="h-3 w-3" /> Add Micro
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
