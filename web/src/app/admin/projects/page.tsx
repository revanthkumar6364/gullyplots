"use client";

import { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShieldCheck, Upload, FileText, CheckCircle, Search, Filter, MapPin, Building2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type ProjectStatus = "Active" | "Approved" | "Pending" | "Rejected" | "Closed";
type VerificationStatus = "Not Verified" | "RERA Verified" | "Authority Approved" | "Platform Verified";

interface ProjectRow {
    id: string;
    name: string;
    builder: string;
    city: string;
    plots: number;
    status: ProjectStatus;
    verification: VerificationStatus;
    verificationNote: string;
    documents: string[];
}

const initialProjects: ProjectRow[] = [
    { id: "1", name: "Green Meadows Phase II", builder: "Skyline Developers", city: "Pune", plots: 64, status: "Active", verification: "RERA Verified", verificationNote: "RERA docs verified", documents: ["RERA Certificate.pdf"] },
    { id: "2", name: "Heritage Greens", builder: "Heritage Builders", city: "Pune", plots: 32, status: "Pending", verification: "Not Verified", verificationNote: "", documents: [] },
    { id: "3", name: "Palm City Phase III", builder: "Prime Realtors", city: "Pune", plots: 45, status: "Pending", verification: "Not Verified", verificationNote: "", documents: [] },
    { id: "4", name: "Sunrise Heights", builder: "Skyline Developers", city: "Pune", plots: 48, status: "Approved", verification: "Platform Verified", verificationNote: "Platform team verified", documents: ["Site Plan.pdf"] },
];

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState(initialProjects);
    const [search, setSearch] = useState("");
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [verifyDialog, setVerifyDialog] = useState(false);
    const [selectedProject, setSelectedProject] = useState<ProjectRow | null>(null);
    const [verStatus, setVerStatus] = useState<VerificationStatus>("Not Verified");
    const [verNote, setVerNote] = useState("");

    const filtered = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.builder.toLowerCase().includes(search.toLowerCase()));

    const handleApprove = (id: string, name: string) => {
        setProjects(projects.map((p) => p.id === id ? { ...p, status: "Approved" } : p));
        toast({ title: "Authorized", description: `"${name}" deployment has been approved.` });
    };

    const handleReject = (id: string, name: string) => {
        setProjects(projects.map((p) => p.id === id ? { ...p, status: "Rejected" } : p));
        toast({ title: "Deployment Blocked", description: `"${name}" has been rejected.`, variant: "destructive" });
    };

    const openVerifyDialog = (project: ProjectRow) => {
        setSelectedProject(project);
        setVerStatus(project.verification);
        setVerNote(project.verificationNote);
        setVerifyDialog(true);
    };

    const handleVerify = () => {
        if (!selectedProject) return;
        setProjects(projects.map(p => p.id === selectedProject.id ? { ...p, verification: verStatus, verificationNote: verNote } : p));
        toast({ title: "Verification Pulse Sync", description: `"${selectedProject.name}" status updated to ${verStatus}.` });
        setVerifyDialog(false);
    };

    const handleDocFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && selectedProject) {
            setProjects(projects.map(p => p.id === selectedProject.id ? { ...p, documents: [...p.documents, file.name] } : p));
            toast({ title: "Artifact Attached", description: `"${file.name}" uploaded to project registry.` });
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Asset Deployment Registry</h1>
                        <p className="text-muted-foreground font-bold text-lg">Cross-platform project auditing and compliance oversight</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                            <Input
                                placeholder="Search Projects or Builders..."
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

                <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-secondary/20">
                                <TableRow className="border-border/40 h-16 hover:bg-transparent">
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 pl-10">Project Identity</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Operating Node</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Inventory</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Deploy Status</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Compliance Level</TableHead>
                                    <TableHead className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-right pr-10">Strategic Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.map((p) => (
                                    <TableRow key={p.id} className="border-border/20 h-24 hover:bg-secondary/5 group transition-colors">
                                        <TableCell className="pl-10">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary border border-border/20 group-hover:scale-110 transition-transform">
                                                    <MapPin className="h-6 w-6" />
                                                </div>
                                                <div className="space-y-0.5">
                                                    <div className="font-bold text-lg tracking-tight">{p.name}</div>
                                                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest italic">{p.city} Operations</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2 text-primary/80 font-bold text-sm uppercase tracking-tighter">
                                                <Building2 className="h-4 w-4 text-primary/40" /> {p.builder}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-bold text-lg tabular-nums">{p.plots} Slots</TableCell>
                                        <TableCell>
                                            <Badge variant={p.status === "Active" ? "success" : p.status === "Pending" ? "warning" : "destructive"} className="text-[9px] font-bold uppercase tracking-widest px-3 h-7 rounded-lg">
                                                {p.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={`text-[9px] font-bold uppercase tracking-widest px-3 h-7 rounded-lg border-2 ${p.verification === "Not Verified" ? "border-muted-foreground/20 text-muted-foreground" : "border-info/40 text-info bg-info/5"}`}>
                                                {p.verification}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="pr-10">
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="ghost" className="h-11 w-11 rounded-xl hover:bg-primary/10 hover:text-primary transition-all p-0">
                                                    <Eye className="h-5 w-5" />
                                                </Button>
                                                {p.status === "Pending" && (
                                                    <>
                                                        <Button className="h-11 px-5 rounded-xl bg-success hover:bg-success/90 font-bold text-[9px] uppercase tracking-widest shadow-lg shadow-success/10" onClick={() => handleApprove(p.id, p.name)}>Approve</Button>
                                                        <Button variant="outline" className="h-11 px-5 rounded-xl border-border/60 hover:bg-destructive/10 hover:text-destructive font-bold text-[9px] uppercase tracking-widest" onClick={() => handleReject(p.id, p.name)}>Reject</Button>
                                                    </>
                                                )}
                                                <Button variant="outline" className="h-11 px-5 rounded-xl border-primary/40 text-primary hover:bg-primary/5 font-bold text-[9px] uppercase tracking-widest gap-2" onClick={() => openVerifyDialog(p)}>
                                                    <ShieldCheck className="h-4 w-4" /> Verify
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Verification Dialog */}
                <Dialog open={verifyDialog} onOpenChange={setVerifyDialog}>
                    <DialogContent className="rounded-[2.5rem] border-none shadow-3xl p-10 max-w-md">
                        <DialogHeader className="mb-8">
                            <DialogTitle className="text-3xl font-heading font-bold tracking-tighter flex items-center gap-4">
                                <ShieldCheck className="h-10 w-10 text-primary" /> Deployment Audit
                            </DialogTitle>
                            <DialogDescription className="text-lg font-bold text-muted-foreground italic mt-2">Update compliance status for "{selectedProject?.name}"</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Compliance Spectrum</Label>
                                <Select value={verStatus} onValueChange={(v) => setVerStatus(v as VerificationStatus)}>
                                    <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40"><SelectValue /></SelectTrigger>
                                    <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                        <SelectItem value="Not Verified">Not Verified</SelectItem>
                                        <SelectItem value="RERA Verified">RERA Certified Node</SelectItem>
                                        <SelectItem value="Authority Approved">Authority Authorized</SelectItem>
                                        <SelectItem value="Platform Verified">Platform Principal Verified</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Audit Rationale</Label>
                                <Textarea value={verNote} onChange={(e) => setVerNote(e.target.value)} placeholder="Enter formal compliance notes..." className="min-h-[120px] rounded-2xl border-border/40 font-bold p-6 bg-secondary/5 focus:ring-primary/20" />
                            </div>
                            <div className="space-y-3">
                                <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Evidence Repository</Label>
                                <input ref={fileInputRef} type="file" className="hidden" onChange={handleDocFile} />
                                <Button variant="outline" className="h-14 w-full rounded-2xl border-dashed border-2 border-border/60 hover:bg-secondary/50 font-bold text-[10px] uppercase tracking-widest gap-3" onClick={() => fileInputRef.current?.click()}>
                                    <Upload className="h-5 w-5 text-primary" /> Inject Artifact
                                </Button>
                                {selectedProject?.documents && selectedProject.documents.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {selectedProject.documents.map((doc, i) => (
                                            <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tight text-primary p-2 bg-primary/5 rounded-lg border border-primary/20">
                                                <FileText className="h-3 w-3" /> {doc}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <DialogFooter className="mt-10 gap-3">
                            <Button variant="ghost" className="h-14 flex-1 rounded-2xl font-bold uppercase tracking-widest" onClick={() => setVerifyDialog(false)}>Cancel Audit</Button>
                            <Button className="h-14 flex-1 rounded-2xl gradient-primary shadow-xl shadow-primary/20 font-bold uppercase tracking-widest" onClick={handleVerify}>Sync Verification</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </DashboardLayout>
    );
}
