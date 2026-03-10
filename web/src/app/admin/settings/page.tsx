"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Save, Settings2, ShieldCheck, AlertCircle, Users, Package, Sliders, ChevronDown, Activity, Trash2, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const initialDisputes = [
    { id: "1", buyer: "Rahul Sharma", builder: "Skyline Developers", type: "Incorrect Plot Info", status: "Open", date: "2026-02-25" },
    { id: "2", buyer: "Priya Mehta", builder: "Prime Realtors", type: "Price Mismatch", status: "Under Review", date: "2026-02-22" },
    { id: "3", buyer: "Vikram Kumar", builder: "Metro Developers", type: "Unavailable Plot Listed", status: "Resolved", date: "2026-02-18" },
];

const inactivePlots = [
    { plot: "E-14", project: "Green Valley", builder: "Heritage Builders", lastUpdated: "2026-01-05", days: 56 },
    { plot: "F-03", project: "Sunset Enclave", builder: "Skyline Developers", lastUpdated: "2026-01-12", days: 49 },
    { plot: "G-21", project: "Palm City Phase I", builder: "Prime Realtors", lastUpdated: "2026-01-20", days: 41 },
];

export default function AdminSettingsPage() {
    const { toast } = useToast();
    const [matchThreshold, setMatchThreshold] = useState("60");
    const [requirementExpiry, setRequirementExpiry] = useState("30");
    const [plotAutoArchive, setPlotAutoArchive] = useState("60");
    const [disputes, setDisputes] = useState(initialDisputes);

    const handleSaveSettings = () => {
        toast({ title: "Core Sync Complete", description: "Global engine parameters have been synchronized with the live cluster." });
    };

    const handleDisputeAction = (id: string, action: string) => {
        setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, status: action } : d));
        toast({ title: "Resolution Sync", description: `Dispute record updated to global status: ${action}` });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Global Parameters</h1>
                        <p className="text-muted-foreground font-bold text-lg">Platform engine calibration and governance calibration</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            className="gradient-primary h-14 px-10 rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20"
                            onClick={handleSaveSettings}
                        >
                            Authorize Global Sync
                        </Button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Engine Threshold Calibration */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden group">
                        <CardHeader className="p-10 pb-0 flex flex-row items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <Sliders className="h-6 w-6 text-primary group-hover:rotate-180 transition-transform duration-700" /> Neural Match Engine
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Calibration of lead generation and auto-maintenance</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-8">
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Lead Threshold (%)</Label>
                                    <div className="h-16 relative">
                                        <Input type="number" min="0" max="100" value={matchThreshold} onChange={(e) => setMatchThreshold(e.target.value)} className="h-full rounded-2xl border-border/40 font-bold text-2xl pr-12 bg-secondary/10 focus:ring-primary/20" />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-muted-foreground/30 text-xl">%</span>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Expiry (Days)</Label>
                                    <Input type="number" value={requirementExpiry} onChange={(e) => setRequirementExpiry(e.target.value)} className="h-16 rounded-2xl border-border/40 font-bold text-2xl bg-secondary/10 focus:ring-primary/20" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Archive (Days)</Label>
                                    <Input type="number" value={plotAutoArchive} onChange={(e) => setPlotAutoArchive(e.target.value)} className="h-16 rounded-2xl border-border/40 font-bold text-2xl bg-secondary/10 focus:ring-primary/20" />
                                </div>
                            </div>

                            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-4">
                                <Activity className="h-5 w-5 text-primary mt-1" />
                                <p className="text-xs font-bold text-muted-foreground leading-relaxed italic">Only matches above the <span className="text-primary">{matchThreshold}%</span> spectral limit will be reported as high-fidelity leads. Requirements will purge from live cycle after {requirementExpiry} solar days.</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Governance Rules and Controls */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden group">
                        <CardHeader className="p-10 pb-0">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <ShieldCheck className="h-6 w-6 text-success" /> Quality Governance Matrix
                                </CardTitle>
                                <p className="text-sm font-bold text-muted-foreground italic">Active compliance protocols and security gates</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-4">
                            {[
                                { label: "MFA Verification", status: "Global Enforcement", icon: Mail, color: "text-primary" },
                                { label: "Lead De-Duplication", status: "Neural Layer", icon: Package, color: "text-accent" },
                                { label: "Builder Latency Audit", status: "Active Monitor", icon: Activity, color: "text-info" },
                                { label: "Auto-Expiry Cycle", status: "Autonomous", icon: Save, color: "text-success" },
                            ].map((item, i) => (
                                <div key={item.label} className="flex items-center justify-between p-5 rounded-[1.5rem] bg-secondary/10 hover:bg-secondary/20 transition-all border border-border/20 group/item">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl bg-background border border-border/40 ${item.color} group-hover/item:scale-110 transition-transform`}>
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold tracking-tight">{item.label}</p>
                                            <p className="text-[10px] font-bold text-muted-foreground italic">{item.status}</p>
                                        </div>
                                    </div>
                                    <Badge className="bg-success text-white font-bold text-[8px] uppercase tracking-widest px-3 h-6 rounded-lg">Enabled</Badge>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Tactical Dispute Resolution */}
                <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-10 pb-2">
                        <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                            <AlertCircle className="h-6 w-6 text-warning" /> Tactical Dispute Queue
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-secondary/20">
                                <TableRow className="border-border/40 h-16 hover:bg-transparent">
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 pl-10">Initiator Node</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Target Node</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Classification</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">System State</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-right pr-10">Operational Override</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {disputes.map((d) => (
                                    <TableRow key={d.id} className="border-border/20 h-24 hover:bg-secondary/5 transition-colors">
                                        <TableCell className="pl-10 font-bold text-md">{d.buyer}</TableCell>
                                        <TableCell className="font-bold text-sm text-primary uppercase tracking-tighter">{d.builder}</TableCell>
                                        <TableCell className="text-sm font-medium">{d.type}</TableCell>
                                        <TableCell>
                                            <Badge variant={d.status === "Open" ? "warning" : d.status === "Resolved" ? "success" : "info"} className="text-[9px] font-bold uppercase tracking-widest px-3 h-7 rounded-lg">
                                                {d.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="pr-10">
                                            <div className="flex justify-end">
                                                <Select onValueChange={(v) => handleDisputeAction(d.id, v)}>
                                                    <SelectTrigger className="w-44 h-11 rounded-xl font-bold text-[10px] uppercase tracking-widest border-border/60 bg-background shadow-sm">
                                                        <SelectValue placeholder="System Action" />
                                                    </SelectTrigger>
                                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                                        <SelectItem value="Under Review">Internal Audit</SelectItem>
                                                        <SelectItem value="Resolved">Resolution Sync</SelectItem>
                                                        <SelectItem value="Escalated">L2 Escalation</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Global Inventory Auditor */}
                <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden mb-20">
                    <CardHeader className="p-10 pb-2 flex flex-row items-center justify-between">
                        <CardTitle className="text-2xl font-heading font-bold tracking-tight flex items-center gap-3">
                            <Package className="h-6 w-6 text-muted-foreground" /> Global Inventory Watchdog
                        </CardTitle>
                        <Badge className="bg-destructive/10 text-destructive border-destructive/20 h-8 px-4 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                            Stale Assets Detected
                        </Badge>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-secondary/20">
                                <TableRow className="border-border/40 h-16 hover:bg-transparent">
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 pl-10">Asset ID</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Deployment</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Owner Node</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Entropy (Days)</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-right pr-10">Override</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {inactivePlots.map((p) => (
                                    <TableRow key={p.plot} className="border-border/20 h-24 hover:bg-secondary/5 transition-colors">
                                        <TableCell className="pl-10 font-bold text-xl tracking-tighter">Plot {p.plot}</TableCell>
                                        <TableCell className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">{p.project}</TableCell>
                                        <TableCell className="font-bold text-primary/80 uppercase tracking-tighter">{p.builder}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="flex-1 h-2 w-24 bg-secondary rounded-full overflow-hidden">
                                                    <div className={`h-full ${p.days > 50 ? 'bg-destructive' : 'bg-warning'} scale-x-[${Math.min(p.days / 100, 1)}] origin-left transition-transform duration-1000`} style={{ width: `${Math.min(p.days, 100)}%` }} />
                                                </div>
                                                <span className={`font-bold text-sm tabular-nums ${p.days > 50 ? 'text-destructive' : 'text-warning'}`}>{p.days}d</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="pr-10">
                                            <div className="flex justify-end">
                                                <Button variant="outline" className="h-11 px-6 rounded-xl border-border/80 hover:bg-destructive/10 hover:text-destructive font-bold text-[9px] uppercase tracking-widest gap-2">
                                                    <Trash2 className="h-4 w-4" /> Purge Asset
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
