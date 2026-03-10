"use client";

import { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Upload, Search, Filter, Edit2, Heart, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type PlotAvailability = "Available" | "Sold" | "Blocked" | "On Hold";
type DimensionUnit = "Feet" | "Meter";

interface Plot {
    id: string;
    plotNumber: string;
    phaseId: string;
    phaseName: string;
    project: string;
    length: number;
    breadth: number;
    unit: DimensionUnit;
    areaSqft: number;
    areaSqm: number;
    price: number;
    facing: string;
    availability: PlotAvailability;
    lastUpdated: string;
    shortlistCount: number;
}

const calcArea = (l: number, b: number, unit: DimensionUnit) => {
    const sqft = unit === "Feet" ? l * b : l * b * 10.7639;
    const sqm = unit === "Meter" ? l * b : l * b * 0.0929;
    return { sqft: Math.round(sqft * 100) / 100, sqm: Math.round(sqm * 100) / 100 };
};

const initialPlots: Plot[] = [
    { id: "1", plotNumber: "A-01", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 40, breadth: 30, unit: "Feet", areaSqft: 1200, areaSqm: 111.48, price: 2400000, facing: "East", availability: "Available", lastUpdated: "2026-02-25", shortlistCount: 12 },
    { id: "2", plotNumber: "A-02", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 50, breadth: 30, unit: "Feet", areaSqft: 1500, areaSqm: 139.35, price: 3000000, facing: "North", availability: "Available", lastUpdated: "2026-02-25", shortlistCount: 8 },
    { id: "3", plotNumber: "A-03", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 40, breadth: 30, unit: "Feet", areaSqft: 1200, areaSqm: 111.48, price: 2200000, facing: "West", availability: "Sold", lastUpdated: "2026-02-20", shortlistCount: 5 },
    { id: "4", plotNumber: "B-01", phaseId: "p3", phaseName: "Phase 1", project: "Sunrise Heights", length: 60, breadth: 30, unit: "Feet", areaSqft: 1800, areaSqm: 167.23, price: 3600000, facing: "South", availability: "Available", lastUpdated: "2026-02-24", shortlistCount: 15 },
];

const getAvailabilityVariant = (a: PlotAvailability) => {
    switch (a) {
        case "Available": return "success";
        case "Sold": return "secondary";
        case "Blocked": return "destructive";
        case "On Hold": return "warning";
        default: return "secondary";
    }
};

const formatPrice = (p: number) => `₹${(p / 100000).toFixed(2)}L`;

export default function BuilderPlotsPage() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<string>("all");
    const [plots, setPlots] = useState(initialPlots);
    const { toast } = useToast();
    const csvInputRef = useRef<HTMLInputElement>(null);

    // Add plot dialog
    const [addDialog, setAddDialog] = useState(false);
    const [np, setNp] = useState({ plotNumber: "", phaseName: "Phase 2", project: "Green Meadows Phase II", length: "", breadth: "", unit: "Feet" as DimensionUnit, price: "", facing: "East" });

    // Edit plot dialog
    const [editDialog, setEditDialog] = useState(false);
    const [editPlot, setEditPlot] = useState<Plot | null>(null);
    const [editPrice, setEditPrice] = useState("");
    const [editLength, setEditLength] = useState("");
    const [editBreadth, setEditBreadth] = useState("");
    const [editAvailability, setEditAvailability] = useState<PlotAvailability>("Available");

    const filtered = plots.filter((p) => {
        const matchSearch = p.plotNumber.toLowerCase().includes(search.toLowerCase()) || p.project.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || p.availability === filter;
        return matchSearch && matchFilter;
    });

    const handleAddPlot = () => {
        const l = parseFloat(np.length);
        const b = parseFloat(np.breadth);
        const price = parseFloat(np.price);
        if (!np.plotNumber.trim() || isNaN(l) || isNaN(b) || isNaN(price)) {
            toast({ title: "Missing Fields", description: "Please fill in all required fields.", variant: "destructive" });
            return;
        }
        const { sqft, sqm } = calcArea(l, b, np.unit);
        const newPlot: Plot = {
            id: crypto.randomUUID(), plotNumber: np.plotNumber, phaseId: "new", phaseName: np.phaseName,
            project: np.project, length: l, breadth: b, unit: np.unit, areaSqft: sqft, areaSqm: sqm,
            price, facing: np.facing, availability: "Available",
            lastUpdated: new Date().toISOString().split("T")[0], shortlistCount: 0,
        };
        setPlots([newPlot, ...plots]);
        setAddDialog(false);
        setNp({ plotNumber: "", phaseName: "Phase 2", project: "Green Meadows Phase II", length: "", breadth: "", unit: "Feet", price: "", facing: "East" });
        toast({ title: "Plot Added", description: `Plot ${np.plotNumber} (${sqft} sq.ft) added successfully.` });
    };

    const openEditDialog = (plot: Plot) => {
        setEditPlot(plot);
        setEditPrice(String(plot.price));
        setEditLength(String(plot.length));
        setEditBreadth(String(plot.breadth));
        setEditAvailability(plot.availability);
        setEditDialog(true);
    };

    const handleEditPlot = () => {
        if (!editPlot) return;
        const l = parseFloat(editLength);
        const b = parseFloat(editBreadth);
        const price = parseFloat(editPrice);
        if (isNaN(l) || isNaN(b) || isNaN(price)) {
            toast({ title: "Invalid Input", description: "Please enter valid numbers.", variant: "destructive" });
            return;
        }
        const { sqft, sqm } = calcArea(l, b, editPlot.unit);
        setPlots(plots.map(p => p.id === editPlot.id ? {
            ...p, length: l, breadth: b, areaSqft: sqft, areaSqm: sqm, price,
            availability: editAvailability, lastUpdated: new Date().toISOString().split("T")[0],
        } : p));
        setEditDialog(false);
        toast({ title: "Plot Updated", description: `Plot ${editPlot.plotNumber} has been updated.` });
    };

    const handleCSVUpload = () => csvInputRef.current?.click();
    const handleCSVFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            toast({ title: "Processing Inventory", description: `Extracting data from "${file.name}"...` });
            setTimeout(() => {
                toast({ title: "Import Successful", description: "50 plots added to your inventory." });
            }, 1500);
            e.target.value = "";
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-heading font-bold tracking-tight">Inventory Terminal</h1>
                        <p className="text-muted-foreground font-medium">Precision plot management with real-time analytics</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <input ref={csvInputRef} type="file" accept=".csv" className="hidden" onChange={handleCSVFile} />
                        <Button variant="outline" className="h-12 px-6 border-border/60 font-bold gap-2 hover:bg-secondary/50 transition-all" onClick={handleCSVUpload}>
                            <Upload className="h-5 w-5" /> Bulk Import
                        </Button>
                        <Button className="h-12 px-6 gradient-primary font-bold gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-transform" onClick={() => setAddDialog(true)}>
                            <Plus className="h-5 w-5" /> Add Individual Plot
                        </Button>
                    </div>
                </div>

                {/* Tactical Overview */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    {[
                        { label: "Gross Inventory", value: plots.length, color: "primary" },
                        { label: "Ready to Sell", value: plots.filter(p => p.availability === "Available").length, color: "success" },
                        { label: "Realized Sales", value: plots.filter(p => p.availability === "Sold").length, color: "muted" },
                        { label: "Blocked Deposits", value: plots.filter(p => p.availability === "Blocked").length, color: "destructive" },
                        { label: "Interest / Leads", value: plots.reduce((a, b) => a + b.shortlistCount, 0), color: "accent" },
                    ].map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-border/50 hover:border-border transition-colors group relative overflow-hidden">
                                <CardContent className="p-6">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">{s.label}</p>
                                    <p className={`text-3xl font-heading font-bold text-${s.color === "primary" ? "primary" : s.color}`}>{s.value}</p>
                                    <div className={`absolute bottom-0 left-0 w-full h-1 bg-${s.color === "primary" ? "primary" : s.color}/20 group-hover:h-2 transition-all`} />
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <Card className="border-border/50 shadow-sm overflow-hidden">
                    <CardContent className="p-6 bg-secondary/5">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input placeholder="Filter by Plot #, Project or Phase..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-14 pl-12 rounded-2xl font-bold bg-background border-none shadow-inner" />
                            </div>
                            <Select value={filter} onValueChange={setFilter}>
                                <SelectTrigger className="w-full md:w-64 h-14 rounded-2xl font-bold border-none shadow-inner bg-background px-6">
                                    <div className="flex items-center gap-2">
                                        <Filter className="h-5 w-5 text-accent" />
                                        <SelectValue placeholder="Status Filter" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent className="rounded-[1.5rem] border-none shadow-3xl font-bold">
                                    <SelectItem value="all">All Inventory</SelectItem>
                                    <SelectItem value="Available">Available Only</SelectItem>
                                    <SelectItem value="Sold">Sold Items</SelectItem>
                                    <SelectItem value="Blocked">Blocked / Reserved</SelectItem>
                                    <SelectItem value="On Hold">Delayed / Hold</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>

                    <CardContent className="p-0 border-t border-border/50">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-secondary/10">
                                    <TableRow className="border-none">
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest pl-6 h-14">Identity</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14">Origin</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14 text-center">Dimensions</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14 text-right">Area (FT²)</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14 text-right">Valuation</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14">Status</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-14 text-right pr-6">Management</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <AnimatePresence mode="popLayout">
                                        {filtered.map((plot) => (
                                            <motion.tr
                                                layout
                                                key={plot.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="group hover:bg-accent/5 transition-colors border-b border-border/30"
                                            >
                                                <TableCell className="pl-6 h-20">
                                                    <p className="font-heading font-bold text-lg text-primary">{plot.plotNumber}</p>
                                                    <p className="text-[10px] uppercase font-bold tracking-tighter text-muted-foreground">{plot.facing} Facing</p>
                                                </TableCell>
                                                <TableCell>
                                                    <p className="font-bold text-sm">{plot.project}</p>
                                                    <p className="text-xs font-semibold text-muted-foreground">{plot.phaseName}</p>
                                                </TableCell>
                                                <TableCell className="text-center font-bold text-sm">
                                                    {plot.length} × {plot.breadth} <span className="text-[10px] text-muted-foreground">{plot.unit.toLowerCase()}</span>
                                                </TableCell>
                                                <TableCell className="text-right font-bold text-sm">
                                                    {plot.areaSqft.toLocaleString()}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <p className="font-bold text-md text-emerald-medium">{formatPrice(plot.price)}</p>
                                                    <p className="text-[9px] font-bold text-muted-foreground uppercase">ASKING PRICE</p>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={getAvailabilityVariant(plot.availability) as any} className="rounded-full px-4 h-7 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                                                        {plot.availability}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right pr-6">
                                                    <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all rounded-full" onClick={() => openEditDialog(plot)}>
                                                        <Edit2 className="h-5 w-5" />
                                                    </Button>
                                                </TableCell>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </TableBody>
                            </Table>
                        </div>
                        {filtered.length === 0 && (
                            <div className="py-20 text-center">
                                <div className="h-20 w-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Search className="h-10 w-10 text-muted-foreground" />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-foreground">Zero Inventory Found</h3>
                                <p className="text-muted-foreground font-medium mt-2">Try adjusting your filters or search terms.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Add/Edit Dialogs would follow with similar premium styling */}
        </DashboardLayout>
    );
}
