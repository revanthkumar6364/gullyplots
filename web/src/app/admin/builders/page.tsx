"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, History, Ban, CheckCircle, Clock, Eye, ShieldAlert, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type BuilderStatus = "Approved" | "Pending" | "Temporarily Suspended" | "On Hold" | "Permanently Suspended" | "Blacklisted";
type SuspensionType = "Temporarily Suspended" | "On Hold" | "Permanently Suspended" | "Blacklisted";

interface SuspensionLog {
    id: string;
    action: string;
    reason: string;
    date: string;
    duration?: string;
    by: string;
}

interface Builder {
    id: string;
    name: string;
    rera: string;
    city: string;
    projects: number;
    status: BuilderStatus;
    suspensionHistory: SuspensionLog[];
}

const initialBuilders: Builder[] = [
    { id: "1", name: "Skyline Developers", rera: "RERA/MH/2024/001234", city: "Pune", projects: 4, status: "Approved", suspensionHistory: [] },
    { id: "2", name: "Heritage Builders", rera: "RERA/MH/2025/005678", city: "Mumbai", projects: 0, status: "Pending", suspensionHistory: [] },
    { id: "3", name: "Metro Developers", rera: "RERA/KA/2024/009012", city: "Bangalore", projects: 0, status: "Pending", suspensionHistory: [] },
    { id: "4", name: "Prime Realtors", rera: "RERA/MH/2023/003456", city: "Pune", projects: 6, status: "Approved", suspensionHistory: [] },
    {
        id: "5", name: "Golden Homes", rera: "RERA/TN/2024/007890", city: "Chennai", projects: 2, status: "Temporarily Suspended", suspensionHistory: [
            { id: "s1", action: "Temporarily Suspended", reason: "Unverified RERA documents in Q1 Audit", date: "2026-02-20", duration: "30 days", by: "Admin Principal" },
        ]
    },
];

export default function AdminBuildersPage() {
    const [search, setSearch] = useState("");
    const [builders, setBuilders] = useState<Builder[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        api.get('/admin/builders')
            .then(res => setBuilders(res.data.map((b: any) => ({
                id: b.id,
                name: b.name,
                rera: b.rera ?? '—',
                city: b.city ?? '—',
                projects: b.projects?.length ?? 0,
                status: b.status ?? 'Pending',
                suspensionHistory: Array.isArray(b.suspensionHistory) ? b.suspensionHistory : [],
            }))))
            .catch(() => setBuilders([]))
            .finally(() => setLoading(false));
    }, []);

    const [suspendDialog, setSuspendDialog] = useState(false);
    const [selectedBuilder, setSelectedBuilder] = useState<Builder | null>(null);
    const [suspensionType, setSuspensionType] = useState<SuspensionType>("Temporarily Suspended");
    const [suspensionReason, setSuspensionReason] = useState("");
    const [suspensionDuration, setSuspensionDuration] = useState("7");

    const [historyDialog, setHistoryDialog] = useState(false);
    const [historyBuilder, setHistoryBuilder] = useState<Builder | null>(null);

    const filtered = builders.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()) || b.rera.toLowerCase().includes(search.toLowerCase()));

    const updateStatus = async (id: string, status: string, extras?: Record<string, any>) => {
        try {
            await api.put(`/admin/builders/${id}/status`, { status, ...extras });
        } catch {
            // silently fail - local state still updates
        }
    };

    const handleApprove = async (id: string) => {
        setBuilders(builders.map((b) => b.id === id ? { ...b, status: "Approved" as BuilderStatus } : b));
        await updateStatus(id, "approved");
        toast({ title: "Authorized", description: "Builder identity verified and authorized for plot registry." });
    };

    const handleReject = async (id: string) => {
        setBuilders(builders.map((b) => b.id === id ? { ...b, status: "Permanently Suspended" as BuilderStatus } : b));
        await updateStatus(id, "rejected");
        toast({ title: "Portal Access Denied", description: "Builder record has been purged from active registry.", variant: "destructive" });
    };

    const openSuspendDialog = (builder: Builder) => {
        setSelectedBuilder(builder);
        setSuspensionType("Temporarily Suspended");
        setSuspensionReason("");
        setSuspendDialog(true);
    };

    const handleSuspend = async () => {
        if (!selectedBuilder || !suspensionReason.trim()) return;
        const log: SuspensionLog = {
            id: crypto.randomUUID(),
            action: suspensionType,
            reason: suspensionReason,
            date: new Date().toISOString().split("T")[0],
            duration: suspensionType === "Temporarily Suspended" ? `${suspensionDuration} days` : undefined,
            by: "Admin Principal",
        };
        setBuilders(builders.map((b) => b.id === selectedBuilder.id ? { ...b, status: suspensionType as BuilderStatus, suspensionHistory: [...b.suspensionHistory, log] } : b));
        await updateStatus(selectedBuilder.id, "suspended", { reason: suspensionReason, suspensionType });
        toast({ title: `Governance: ${suspensionType}`, description: `Sanction applied to ${selectedBuilder.name}.` });
        setSuspendDialog(false);
    };

    const handleReactivate = async (id: string) => {
        const reactivateLog = { id: crypto.randomUUID(), action: "Reactivated", reason: "Mandatory compliance restoration", date: new Date().toISOString().split("T")[0], by: "Admin Principal" };
        setBuilders(builders.map((b) => b.id === id ? { ...b, status: "Approved" as BuilderStatus, suspensionHistory: [...b.suspensionHistory, reactivateLog] } : b));
        await updateStatus(id, "approved");
        toast({ title: "Authorized Restoration", description: "Marketplace access restored for the node." });
    };


    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="page-title">Builder Management</h1>
                        <p className="page-subtitle">Identity verification and builder governance registry</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                            <Input
                                placeholder="Probe by Name or RERA ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-12 h-14 w-80 rounded-2xl border-border/40 font-bold tracking-tight bg-secondary/10 focus:ring-accent"
                            />
                        </div>
                        <Button variant="outline" className="h-14 aspect-square rounded-2xl border-border/60 hover:bg-secondary/50">
                            <Filter className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Tactical Overview */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    {[
                        { label: "Total Nodes", value: builders.length, icon: Clock },
                        { label: "Authorized", value: builders.filter(b => b.status === "Approved").length, color: "text-success" },
                        { label: "Pending Verification", value: builders.filter(b => b.status === "Pending").length, color: "text-accent" },
                        { label: "Sanctioned Nodes", value: builders.filter(b => ["Temporarily Suspended", "On Hold", "Permanently Suspended"].includes(b.status)).length, color: "text-warning" },
                        { label: "Blacklisted", value: builders.filter(b => b.status === "Blacklisted").length, color: "text-destructive" },
                    ].map((s, i) => (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} key={s.label}>
                            <Card className="border-border/40 rounded-[1.5rem] bg-secondary/10 p-6 hover:bg-secondary/20 transition-all">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">{s.label}</p>
                                <p className={`text-3xl font-heading font-bold tracking-tighter ${s.color || "text-foreground"}`}>{s.value}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-secondary/20">
                                <TableRow className="border-border/40 h-16 hover:bg-transparent">
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 pl-10">Legal Entity</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">RERA Identity</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Operations</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-center">Projects</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Auth Status</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-right pr-10">Strategic Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.map((b) => (
                                    <TableRow key={b.id} className="border-border/20 h-24 hover:bg-secondary/5 group transition-colors">
                                        <TableCell className="pl-10">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center font-bold text-primary border border-border/20 group-hover:scale-110 transition-transform">{b.name.charAt(0)}</div>
                                                <div className="font-bold text-lg tracking-tight">{b.name}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-bold text-sm text-muted-foreground tabular-nums tracking-tighter italic">{b.rera}</TableCell>
                                        <TableCell className="font-bold text-sm text-primary/80 uppercase tracking-tighter">{b.city}</TableCell>
                                        <TableCell className="text-center font-bold text-lg tabular-nums">{b.projects}</TableCell>
                                        <TableCell>
                                            <Badge variant={b.status === "Approved" ? "success" : b.status === "Pending" ? "warning" : "destructive"} className="text-[9px] font-bold uppercase tracking-widest px-3 h-7 rounded-lg">
                                                {b.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="pr-10">
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="ghost" className="h-11 w-11 rounded-xl hover:bg-primary/10 hover:text-primary transition-all p-0">
                                                    <Eye className="h-5 w-5" />
                                                </Button>
                                                {b.status === "Pending" && (
                                                    <>
                                                        <Button className="h-11 px-5 rounded-xl bg-success hover:bg-success/90 font-bold text-[9px] uppercase tracking-widest shadow-lg shadow-success/10" onClick={() => handleApprove(b.id)}>Verify</Button>
                                                        <Button variant="outline" className="h-11 px-5 rounded-xl border-border/60 hover:bg-destructive/10 hover:text-destructive font-bold text-[9px] uppercase tracking-widest" onClick={() => handleReject(b.id)}>Block</Button>
                                                    </>
                                                )}
                                                {b.status === "Approved" && (
                                                    <Button variant="outline" className="h-11 px-5 rounded-xl border-border/60 hover:bg-destructive/10 hover:text-destructive font-bold text-[9px] uppercase tracking-widest gap-2" onClick={() => openSuspendDialog(b)}>
                                                        <Ban className="h-4 w-4" /> Sanction
                                                    </Button>
                                                )}
                                                {["Temporarily Suspended", "On Hold"].includes(b.status) && (
                                                    <Button variant="outline" className="h-11 px-5 rounded-xl border-primary/40 text-primary hover:bg-primary/10 font-bold text-[9px] uppercase tracking-widest gap-2" onClick={() => handleReactivate(b.id)}>
                                                        <CheckCircle className="h-4 w-4" /> Restore
                                                    </Button>
                                                )}
                                                {b.suspensionHistory.length > 0 && (
                                                    <Button variant="ghost" className="h-11 w-11 rounded-xl text-muted-foreground hover:bg-secondary transition-all p-0" onClick={() => { setHistoryBuilder(b); setHistoryDialog(true); }}>
                                                        <History className="h-5 w-5" />
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Sanction Dialog */}
                <Dialog open={suspendDialog} onOpenChange={setSuspendDialog}>
                    <DialogContent className="rounded-[2.5rem] border-none shadow-3xl p-10 max-w-md">
                        <DialogHeader className="mb-8">
                            <DialogTitle className="text-3xl font-heading font-bold tracking-tighter flex items-center gap-4">
                                <ShieldAlert className="h-10 w-10 text-destructive" /> Apply Sanctions
                            </DialogTitle>
                            <DialogDescription className="text-lg font-bold text-muted-foreground italic mt-2">Restrict platform access for "{selectedBuilder?.name}"</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Sanction Level</Label>
                                <Select value={suspensionType} onValueChange={(v) => setSuspensionType(v as SuspensionType)}>
                                    <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40"><SelectValue /></SelectTrigger>
                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                        <SelectItem value="Temporarily Suspended">Temporary Lockout</SelectItem>
                                        <SelectItem value="On Hold">Hold for Audit</SelectItem>
                                        <SelectItem value="Permanently Suspended">Total Deactivation</SelectItem>
                                        <SelectItem value="Blacklisted">Blacklist Asset</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {suspensionType === "Temporarily Suspended" && (
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Restriction Window</Label>
                                    <Select value={suspensionDuration} onValueChange={setSuspensionDuration}>
                                        <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                            <SelectItem value="7">7 Standard Days</SelectItem>
                                            <SelectItem value="30">30 Fiscal Days</SelectItem>
                                            <SelectItem value="90">90 Audit Days</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Official Rationale</Label>
                                <Textarea value={suspensionReason} onChange={(e) => setSuspensionReason(e.target.value)} placeholder="Enter formal reason for governance record..." className="min-h-[120px] rounded-2xl border-border/40 font-bold p-6 bg-secondary/5 focus:ring-destructive/20" />
                            </div>
                        </div>
                        <DialogFooter className="mt-10 gap-3">
                            <Button variant="ghost" className="h-14 flex-1 rounded-2xl font-bold uppercase tracking-widest" onClick={() => setSuspendDialog(false)}>Abort</Button>
                            <Button className="h-14 flex-1 rounded-2xl bg-destructive hover:bg-destructive shadow-xl shadow-destructive/20 font-bold uppercase tracking-widest" onClick={handleSuspend}>Authorize Sanction</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* History Dialog */}
                <Dialog open={historyDialog} onOpenChange={setHistoryDialog}>
                    <DialogContent className="rounded-[2.5rem] border-none shadow-3xl p-10 max-w-xl">
                        <DialogHeader className="mb-8">
                            <DialogTitle className="text-3xl font-heading font-bold tracking-tighter flex items-center gap-4">
                                <History className="h-10 w-10 text-primary" /> Governance Log
                            </DialogTitle>
                            <DialogDescription className="text-lg font-bold text-muted-foreground italic mt-2">Audit trail for {historyBuilder?.name}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4 scrollbar-custom">
                            {historyBuilder?.suspensionHistory.map((log) => (
                                <div key={log.id} className="p-6 rounded-[1.5rem] bg-secondary/10 border border-border/20 space-y-4 group">
                                    <div className="flex items-center justify-between">
                                        <Badge variant={log.action === "Reactivated" ? "success" : "warning"} className="text-[10px] font-bold uppercase tracking-widest px-4 h-7 rounded-lg">{log.action}</Badge>
                                        <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">{log.date}</span>
                                    </div>
                                    <p className="text-md font-bold leading-relaxed">{log.reason}</p>
                                    <div className="flex items-center justify-between pt-2 border-t border-border/10">
                                        {log.duration && <span className="text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-2">Window: {log.duration}</span>}
                                        <span className="ml-auto text-[10px] font-bold text-muted-foreground uppercase tracking-widest italic">Auth: {log.by}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </DashboardLayout>
    );
}
