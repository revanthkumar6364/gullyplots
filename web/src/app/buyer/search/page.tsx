"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Heart, Search, SlidersHorizontal, ArrowUpDown, Zap, Map as MapIcon, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const LOCATION_OPTIONS = ["All Locations", "Hinjewadi, Pune", "Wagholi, Pune", "Kharadi, Pune", "Baner, Pune", "Wakad, Pune", "Hadapsar, Pune"];
const FACING_OPTIONS = ["Any", "East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];
const AMENITY_OPTIONS = ["Club House", "Garden", "Park", "Security", "Swimming Pool", "Gym", "Playground", "Temple", "Parking", "CCTV"];
const AVAILABILITY_OPTIONS = ["All", "Available", "On Hold"];
const SORT_OPTIONS = [
    { value: "best_match", label: "Neural Match Score" },
    { value: "price_low", label: "Price: Low → High" },
    { value: "price_high", label: "Price: High → Low" },
    { value: "newest", label: "Recent Integration" },
];

const allPlots = [
    { id: "1", plot: "A-12", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1200 sqft", price: 2400000, priceLabel: "₹24,00,000", score: 92, facing: "East", amenities: ["Club House", "Garden"], availability: "Available", addedDate: "2026-02-20" },
    { id: "2", plot: "A-02", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1500 sqft", price: 3000000, priceLabel: "₹30,00,000", score: 85, facing: "North", amenities: ["Club House", "Swimming Pool"], availability: "Available", addedDate: "2026-02-18" },
    { id: "3", plot: "B-01", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1800 sqft", price: 3600000, priceLabel: "₹36,00,000", score: 78, facing: "South", amenities: ["Park", "Security"], availability: "Available", addedDate: "2026-02-15" },
    { id: "4", plot: "C-15", project: "Palm City Phase III", builder: "Prime Realtors", location: "Baner, Pune", size: "1200 sqft", price: 2800000, priceLabel: "₹28,00,000", score: 72, facing: "East", amenities: ["Garden", "Gym"], availability: "Available", addedDate: "2026-02-22" },
    { id: "5", plot: "B-04", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1500 sqft", price: 3100000, priceLabel: "₹31,00,000", score: 68, facing: "North", amenities: ["Park", "Parking"], availability: "On Hold", addedDate: "2026-02-10" },
    { id: "6", plot: "D-08", project: "Lake View Residency", builder: "Metro Developers", location: "Kharadi, Pune", size: "2000 sqft", price: 4500000, priceLabel: "₹45,00,000", score: 88, facing: "West", amenities: ["Swimming Pool", "Gym", "CCTV"], availability: "Available", addedDate: "2026-02-25" },
    { id: "7", plot: "A-05", project: "Heritage Greens", builder: "Heritage Builders", location: "Hadapsar, Pune", size: "1000 sqft", price: 1800000, priceLabel: "₹18,00,000", score: 62, facing: "South-East", amenities: ["Garden", "Temple"], availability: "Available", addedDate: "2026-02-12" },
];

export default function BuyerSearchPage() {
    const { toast } = useToast();
    const [savedPlots, setSavedPlots] = useState<string[]>([]);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState({
        location: "All Locations",
        budgetMin: "",
        budgetMax: "",
        sizeMin: "",
        sizeMax: "",
        facing: "Any",
        amenities: [] as string[],
        availability: "All",
    });
    const [sort, setSort] = useState("best_match");

    const toggleAmenity = (a: string) => {
        setFilters((prev) => ({
            ...prev,
            amenities: prev.amenities.includes(a) ? prev.amenities.filter((x) => x !== a) : [...prev.amenities, a],
        }));
    };

    const filtered = allPlots
        .filter((p) => {
            if (filters.location !== "All Locations" && p.location !== filters.location) return false;
            if (filters.budgetMin && p.price < Number(filters.budgetMin) * 100000) return false;
            if (filters.budgetMax && p.price > Number(filters.budgetMax) * 100000) return false;
            if (filters.sizeMin && parseInt(p.size) < Number(filters.sizeMin)) return false;
            if (filters.sizeMax && parseInt(p.size) > Number(filters.sizeMax)) return false;
            if (filters.facing !== "Any" && p.facing !== filters.facing) return false;
            if (filters.amenities.length > 0 && !filters.amenities.some((a) => p.amenities.includes(a))) return false;
            if (filters.availability !== "All" && p.availability !== filters.availability) return false;
            return true;
        })
        .sort((a, b) => {
            switch (sort) {
                case "price_low": return a.price - b.price;
                case "price_high": return b.price - a.price;
                case "newest": return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
                default: return b.score - a.score;
            }
        });

    const handleSave = (id: string) => {
        if (savedPlots.includes(id)) {
            setSavedPlots(savedPlots.filter((p) => p !== id));
            toast({ title: "Removed from Watchlist" });
        } else {
            setSavedPlots([...savedPlots, id]);
            toast({ title: "Preference Locked", description: "Node added to your persistent shortlist." });
        }
    };

    const handleContact = (plot: string, project: string) => {
        toast({ title: "Intelligence Shared", description: `Your interest in Plot ${plot} (${project}) has been successfully matched with the builder.` });
    };

    const clearFilters = () => {
        setFilters({ location: "All Locations", budgetMin: "", budgetMax: "", sizeMin: "", sizeMax: "", facing: "Any", amenities: [], availability: "All" });
        toast({ title: "Filters Purged", description: "All parameter restrictions have been reset." });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Global Search</h1>
                        <p className="text-muted-foreground font-bold text-lg">Probe the entire plot network for specific assets</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            variant={showFilters ? "default" : "outline"}
                            className={`h-12 border-border/60 rounded-xl font-bold px-6 gap-2 transition-all ${showFilters ? "gradient-primary shadow-lg border-none" : "hover:bg-secondary/50"}`}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <SlidersHorizontal className="h-4 w-4" /> {showFilters ? "Compress" : "Expand"} Parameter Matrix
                        </Button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ opacity: 0, scaleY: 0.9, originY: 0 }}
                            animate={{ opacity: 1, scaleY: 1 }}
                            exit={{ opacity: 0, scaleY: 0.9 }}
                            transition={{ duration: 0.4, ease: "circOut" }}
                        >
                            <Card className="border-border/40 bg-secondary/5 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                                <CardContent className="p-10">
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Target Geography</Label>
                                            <Select value={filters.location} onValueChange={(v) => setFilters({ ...filters, location: v })}>
                                                <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background shadow-sm hover:border-primary/30 transition-all"><SelectValue /></SelectTrigger>
                                                <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">{LOCATION_OPTIONS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Floor Capital (₹ L)</Label>
                                            <Input type="number" placeholder="e.g. 15" value={filters.budgetMin} onChange={(e) => setFilters({ ...filters, budgetMin: e.target.value })} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Ceiling Capital (₹ L)</Label>
                                            <Input type="number" placeholder="e.g. 50" value={filters.budgetMax} onChange={(e) => setFilters({ ...filters, budgetMax: e.target.value })} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Orientation Protocol</Label>
                                            <Select value={filters.facing} onValueChange={(v) => setFilters({ ...filters, facing: v })}>
                                                <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background shadow-sm"><SelectValue /></SelectTrigger>
                                                <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">{FACING_OPTIONS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Area Floor (sqft)</Label>
                                            <Input type="number" placeholder="e.g. 800" value={filters.sizeMin} onChange={(e) => setFilters({ ...filters, sizeMin: e.target.value })} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Area Ceiling (sqft)</Label>
                                            <Input type="number" placeholder="e.g. 2000" value={filters.sizeMax} onChange={(e) => setFilters({ ...filters, sizeMax: e.target.value })} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Registry Availability</Label>
                                            <Select value={filters.availability} onValueChange={(v) => setFilters({ ...filters, availability: v })}>
                                                <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background shadow-sm"><SelectValue /></SelectTrigger>
                                                <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">{AVAILABILITY_OPTIONS.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                                            </Select>
                                        </div>
                                        <div className="flex items-end pb-1 px-1">
                                            <Button variant="ghost" className="h-12 w-full rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 hover:bg-destructive/10 hover:text-destructive" onClick={clearFilters}>
                                                <X className="h-4 w-4" /> Clear Parameters
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="mt-10 pt-8 border-t border-border/20">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1 mb-4 block">Ecosystem Amenity Matrix</Label>
                                        <div className="flex flex-wrap gap-3">
                                            {AMENITY_OPTIONS.map((a) => (
                                                <button
                                                    key={a}
                                                    type="button"
                                                    onClick={() => toggleAmenity(a)}
                                                    className={`px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 ${filters.amenities.includes(a) ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" : "bg-background text-muted-foreground border-border/60 hover:border-primary/50"}`}
                                                >
                                                    {a}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Intelligence Controls */}
                <div className="flex items-center justify-between pb-6 border-b border-border/30">
                    <div className="flex items-center gap-4 text-muted-foreground font-bold text-xs uppercase tracking-widest">
                        <div className="h-4 w-1 bg-primary rounded-full" />
                        {filtered.length} Assets Identified in Current Matrix
                    </div>
                    <div className="flex items-center gap-4">
                        <Label className="hidden md:block font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Ordering</Label>
                        <Select value={sort} onValueChange={setSort}>
                            <SelectTrigger className="w-56 h-12 rounded-xl font-bold border-border/40 bg-background shadow-sm">
                                <ArrowUpDown className="h-3 w-3 mr-3 text-primary" />
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                {SORT_OPTIONS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Discovery Reservoir */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((p, i) => {
                            const isSaved = savedPlots.includes(p.id);
                            return (
                                <motion.div
                                    layout
                                    key={p.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2.5rem] overflow-hidden group h-full flex flex-col">
                                        <CardContent className="p-8 flex-1 flex flex-col">
                                            <div className="flex items-start justify-between mb-6">
                                                <div className="space-y-1">
                                                    <h3 className="font-heading font-bold text-2xl text-foreground">Plot {p.plot}</h3>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{p.project}</p>
                                                    <p className="text-[10px] font-bold text-accent uppercase tracking-tighter italic">{p.builder}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <Badge className={`rounded-xl px-4 h-8 flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest ${p.score >= 80 ? "bg-success/10 text-success border-success/20" : p.score >= 60 ? "bg-warning/10 text-warning border-warning/20" : "bg-secondary text-muted-foreground"}`}>
                                                        {p.score}% Neural Output
                                                    </Badge>
                                                    <Badge variant={p.availability === "Available" ? "success" : "warning"} className="text-[8px] font-bold uppercase tracking-widest border-none px-3">{p.availability}</Badge>
                                                </div>
                                            </div>

                                            <div className="space-y-4 mb-8">
                                                <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                    <MapPin className="h-4 w-4 text-primary" /> {p.location}
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2.5 text-muted-foreground font-bold text-sm">
                                                        <MapIcon className="h-4 w-4 text-info" /> {p.size} · {p.facing} Orientation
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between pt-2">
                                                    <span className="font-bold text-primary text-2xl tracking-tighter">{p.priceLabel}</span>
                                                    <span className="text-[10px] font-bold text-muted-foreground/50 tabular-nums uppercase tracking-widest">Added: {p.addedDate}</span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-1.5 mb-8">
                                                {p.amenities.map((a) => (
                                                    <span key={a} className="px-2.5 py-1 rounded-lg bg-secondary/30 text-[9px] font-bold uppercase tracking-tight text-muted-foreground/80">{a}</span>
                                                ))}
                                            </div>

                                            <div className="flex gap-3 mt-auto pt-6 border-t border-border/20">
                                                <Button
                                                    className="flex-1 h-14 gradient-primary rounded-2xl font-bold text-[10px] uppercase tracking-[0.15em] shadow-xl shadow-primary/20 hover:scale-[1.03] transition-transform"
                                                    onClick={() => handleContact(p.plot, p.project)}
                                                >
                                                    Contact Builder
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className={`h-14 w-14 rounded-2xl transition-all ${isSaved ? "bg-destructive text-white border-destructive shadow-lg shadow-destructive/20" : "border-border/60 hover:bg-destructive/10 hover:text-destructive"}`}
                                                    onClick={() => handleSave(p.id)}
                                                >
                                                    <Heart className={`h-6 w-6 ${isSaved ? "fill-current scale-110" : "transition-transform group-hover:scale-110"}`} />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 space-y-6">
                        <div className="h-24 w-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto ring-4 ring-secondary/10">
                            <Search className="h-10 w-10 text-muted-foreground/30" />
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-muted-foreground">Zero-Asset Detected</h3>
                        <p className="text-muted-foreground font-medium max-w-sm mx-auto">No plot signatures match your current parameter matrix. Try calibrating your filters.</p>
                    </motion.div>
                )}
            </div>
        </DashboardLayout>
    );
}
