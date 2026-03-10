"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, MapPin, Pencil, X, Target, Zap, Clock, Wallet, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import api from "@/lib/api";

interface Requirement {
    id: string;
    location: string;
    budgetMin: string;
    budgetMax: string;
    sizeMin: string;
    sizeMax: string;
    facing: string;
    amenities: string[];
    timeline: string;
    fundingType: string;
    status: string;
    matches: number;
}

const AMENITY_OPTIONS = ["Club House", "Garden", "Park", "Security", "Swimming Pool", "Gym", "Playground", "Temple", "Parking", "CCTV"];
const FACING_OPTIONS = ["Any", "East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];
const TIMELINE_OPTIONS = ["Immediate", "1 month", "3 months", "6 months", "1 year", "No Rush"];
const FUNDING_OPTIONS = ["Self-funded", "Bank Loan", "Mixed", "Other"];
const LOCATION_OPTIONS = ["Hinjewadi, Pune", "Wagholi, Pune", "Kharadi, Pune", "Baner, Pune", "Wakad, Pune", "Hadapsar, Pune", "Undri, Pune", "Kothrud, Pune"];

const emptyForm: Omit<Requirement, "id" | "matches"> = {
    location: "",
    budgetMin: "",
    budgetMax: "",
    sizeMin: "",
    sizeMax: "",
    facing: "Any",
    amenities: [],
    timeline: "3 months",
    fundingType: "Self-funded",
    status: "Active",
};

export default function BuyerRequirementsPage() {
    const [requirements, setRequirements] = useState<Requirement[]>([]);
    const [loading, setLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState(emptyForm);
    const { toast } = useToast();

    useEffect(() => {
        api.get('/requirements')
            .then(res => {
                const data = res.data.map((r: any) => ({
                    ...r,
                    budgetMin: String(r.budgetMin ?? ''),
                    budgetMax: String(r.budgetMax ?? ''),
                    sizeMin: String(r.sizeMin ?? ''),
                    sizeMax: String(r.sizeMax ?? ''),
                    amenities: Array.isArray(r.amenities) ? r.amenities : [],
                    matches: r.matches?.length ?? 0,
                }));
                setRequirements(data);
            })
            .catch(() => setRequirements([]))
            .finally(() => setLoading(false));
    }, []);


    const openNew = () => {
        setEditingId(null);
        setForm(emptyForm);
        setDialogOpen(true);
    };

    const openEdit = (req: Requirement) => {
        setEditingId(req.id);
        setForm({
            location: req.location,
            budgetMin: req.budgetMin,
            budgetMax: req.budgetMax,
            sizeMin: req.sizeMin,
            sizeMax: req.sizeMax,
            facing: req.facing,
            amenities: req.amenities,
            timeline: req.timeline,
            fundingType: req.fundingType,
            status: req.status,
        });
        setDialogOpen(true);
    };

    const handleSave = async () => {
        if (!form.location || !form.budgetMin || !form.budgetMax) {
            toast({ title: "Validation Error", description: "Location and Budget nodes must be defined.", variant: "destructive" });
            return;
        }
        if (editingId) {
            // Local edit (API has no PATCH endpoint yet)
            setRequirements(prev => prev.map(r => r.id === editingId ? { ...r, ...form } : r));
            toast({ title: "Objective Updated", description: "Requirement parameters have been recalibrated." });
        } else {
            try {
                const payload = {
                    location: form.location,
                    budgetMin: parseFloat(form.budgetMin),
                    budgetMax: parseFloat(form.budgetMax),
                    sizeMin: form.sizeMin ? parseFloat(form.sizeMin) : undefined,
                    sizeMax: form.sizeMax ? parseFloat(form.sizeMax) : undefined,
                    facing: form.facing,
                    amenities: form.amenities,
                    timeline: form.timeline,
                    fundingType: form.fundingType,
                };
                const res = await api.post('/requirements', payload);
                const newReq: Requirement = {
                    ...res.data,
                    budgetMin: String(res.data.budgetMin),
                    budgetMax: String(res.data.budgetMax),
                    sizeMin: String(res.data.sizeMin ?? ''),
                    sizeMax: String(res.data.sizeMax ?? ''),
                    amenities: Array.isArray(res.data.amenities) ? res.data.amenities : [],
                    matches: 0,
                };
                setRequirements(prev => [newReq, ...prev]);
                toast({ title: "Objective Initialized", description: "New acquisition requirement is now active in the matching engine." });
            } catch {
                toast({ title: "Error", description: "Failed to create requirement. Ensure the API is running.", variant: "destructive" });
            }
        }
        setDialogOpen(false);
    };


    const toggleAmenity = (a: string) => {
        setForm(prev => ({
            ...prev,
            amenities: prev.amenities.includes(a) ? prev.amenities.filter(x => x !== a) : [...prev.amenities, a],
        }));
    };

    const handleTogglePause = (id: string) => {
        setRequirements(prev => prev.map(r => {
            if (r.id === id) {
                const newStatus = r.status === "Active" ? "Paused" : "Active";
                toast({ title: `Directive ${newStatus}` });
                return { ...r, status: newStatus };
            }
            return r;
        }));
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="page-title">Requirements</h1>
                        <p className="page-subtitle">Define acquisition targets for the matching engine</p>
                    </div>
                    <Button className="gradient-primary h-14 px-8 rounded-2xl font-bold text-md gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform" onClick={openNew}>
                        <Plus className="h-6 w-6" /> Initialize New Target
                    </Button>
                </div>

                <div className="grid gap-6">
                    <AnimatePresence mode="popLayout">
                        {requirements.map((req, i) => (
                            <motion.div
                                layout
                                key={req.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2.5rem] overflow-hidden group">
                                    <CardContent className="p-10">
                                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                                            <div className="space-y-6 flex-1">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                                        <MapPin className="h-6 w-6 text-primary" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-2xl font-heading font-bold">{req.location}</h3>
                                                        <Badge variant={req.status === "Active" ? "success" : req.status === "Paused" ? "warning" : "secondary"} className="rounded-full px-4 h-6 text-[10px] font-bold uppercase tracking-widest mt-1">
                                                            {req.status} Status
                                                        </Badge>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                                    <div className="space-y-1">
                                                        <p className="label-caps flex items-center gap-2"><Wallet className="h-3 w-3" /> Capital Range</p>
                                                        <p className="font-bold text-lg">₹{req.budgetMin}L – ₹{req.budgetMax}L</p>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="label-caps flex items-center gap-2"><Target className="h-3 w-3" /> Area Blueprint</p>
                                                        <p className="font-bold text-lg">{req.sizeMin && req.sizeMax ? `${req.sizeMin}–${req.sizeMax} sqft` : "Universal"}</p>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="label-caps flex items-center gap-2"><Zap className="h-3 w-3" /> Orientation</p>
                                                        <p className="font-bold text-lg">{req.facing} Facing</p>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="label-caps flex items-center gap-2"><Clock className="h-3 w-3" /> Deployment</p>
                                                        <p className="font-bold text-lg">{req.timeline}</p>
                                                    </div>
                                                </div>

                                                {req.amenities.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 pt-2">
                                                        {req.amenities.map((a) => (
                                                            <Badge key={a} variant="secondary" className="bg-secondary/50 text-[10px] font-bold uppercase tracking-tight py-1 px-3 rounded-lg border-none">{a}</Badge>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col items-center gap-4">
                                                <div className="text-center px-8 py-6 rounded-[2rem] bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 min-w-[140px] shadow-inner">
                                                    <p className="stat-number text-primary">{req.matches}</p>
                                                    <p className="label-caps mt-2">Active Matches</p>
                                                </div>
                                                <Link href="/buyer/matches" className="w-full">
                                                    <Button className="w-full gradient-primary h-12 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20">
                                                        Deploy Analysis
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 mt-10 pt-8 border-t border-border/40">
                                            <Button variant="outline" className="h-12 px-6 rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 border-border/60 hover:bg-secondary/50 transition-all" onClick={() => openEdit(req)}>
                                                <Pencil className="h-4 w-4" /> Edit Parameters
                                            </Button>
                                            <Button variant="ghost" className="h-12 px-6 rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 hover:bg-warning/10 hover:text-warning" onClick={() => handleTogglePause(req.id)}>
                                                {req.status === "Active" ? "Suspend Process" : "Resume Process"}
                                            </Button>
                                            <div className="flex-1" />
                                            <Button variant="ghost" className="h-12 px-6 rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 text-destructive hover:bg-destructive/10" onClick={() => {
                                                setRequirements(prev => prev.map(r => r.id === req.id ? { ...r, status: "Closed" } : r));
                                                toast({ title: "Directive Terminated" });
                                            }}>
                                                <Trash2 className="h-4 w-4" /> Terminate Objective
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Creation / Calibration Interface */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] border-none shadow-3xl p-0">
                    <div className="bg-secondary/10 p-10 border-b border-border/40">
                        <DialogHeader>
                            <DialogTitle className="text-3xl font-heading font-bold tracking-tight">{editingId ? "Recalibrate Objective" : "New Acquisition Objective"}</DialogTitle>
                            <p className="text-muted-foreground font-bold">Define the specific parameters for the neural matching engine</p>
                        </DialogHeader>
                    </div>

                    <div className="p-10 space-y-8">
                        <div className="grid sm:grid-cols-2 gap-8">
                            {/* Geography */}
                            <div className="space-y-3 sm:col-span-2">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Target Geographic Node</Label>
                                <Select value={form.location} onValueChange={v => setForm(p => ({ ...p, location: v }))}>
                                    <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background"><SelectValue placeholder="Select target location" /></SelectTrigger>
                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                        {LOCATION_OPTIONS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Capital */}
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Floor Capital (₹ Lakhs)</Label>
                                <Input type="number" placeholder="e.g. 15" value={form.budgetMin} onChange={e => setForm(p => ({ ...p, budgetMin: e.target.value }))} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                            </div>
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Ceiling Capital (₹ Lakhs)</Label>
                                <Input type="number" placeholder="e.g. 35" value={form.budgetMax} onChange={e => setForm(p => ({ ...p, budgetMax: e.target.value }))} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                            </div>

                            {/* Magnitude */}
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Min Area Blueprint (sqft)</Label>
                                <Input type="number" placeholder="e.g. 800" value={form.sizeMin} onChange={e => setForm(p => ({ ...p, sizeMin: e.target.value }))} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                            </div>
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Max Area Blueprint (sqft)</Label>
                                <Input type="number" placeholder="e.g. 1500" value={form.sizeMax} onChange={e => setForm(p => ({ ...p, sizeMax: e.target.value }))} className="h-14 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                            </div>

                            {/* Orientation */}
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Orientation Protocol</Label>
                                <Select value={form.facing} onValueChange={v => setForm(p => ({ ...p, facing: v }))}>
                                    <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background"><SelectValue /></SelectTrigger>
                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                        {FACING_OPTIONS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Temporal */}
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Temporal Window</Label>
                                <Select value={form.timeline} onValueChange={v => setForm(p => ({ ...p, timeline: v }))}>
                                    <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background"><SelectValue /></SelectTrigger>
                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                        {TIMELINE_OPTIONS.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Assets */}
                        <div className="space-y-4">
                            <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Required Ecosystem Amenities</Label>
                            <div className="flex flex-wrap gap-3">
                                {AMENITY_OPTIONS.map(a => (
                                    <button
                                        key={a}
                                        type="button"
                                        onClick={() => toggleAmenity(a)}
                                        className={`px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 ${form.amenities.includes(a) ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" : "bg-background text-muted-foreground border-border/60 hover:border-primary/50"}`}
                                    >
                                        {a}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-10 border-t border-border/40 flex items-center justify-end gap-6 bg-secondary/5">
                        <Button variant="ghost" className="font-bold text-xs uppercase tracking-widest" onClick={() => setDialogOpen(false)}>Abort Calibration</Button>
                        <Button className="h-16 px-12 gradient-primary rounded-2xl font-bold text-md shadow-xl shadow-primary/20 hover:scale-105 transition-all" onClick={handleSave}>
                            {editingId ? "Commit Calibration" : "Initialize Node"}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </DashboardLayout>
    );
}
