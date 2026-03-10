"use client";

import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    ArrowLeft, Building2, MapPin, Phone, Mail, Globe, FileText,
    FolderKanban, Clock, AlertTriangle, CheckCircle, Ban, History,
    Star, Users, TrendingUp, Calendar, ExternalLink, ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data — same shape as AdminBuilders
const mockBuilders = [
    {
        id: "1", name: "Skyline Developers", rera: "RERA/MH/2024/001234", city: "Pune",
        phone: "+91 98765 43210", email: "info@skylinedev.com", website: "skylinedev.com",
        gst: "27AABCS1429B1ZB", established: "2018",
        status: "Approved", joinedDate: "2024-06-15",
        projects: [
            { id: "p1", name: "Skyline Heights", location: "Hinjewadi, Pune", plots: 48, sold: 32, status: "Active" },
            { id: "p2", name: "Skyline Meadows", location: "Wakad, Pune", plots: 24, sold: 24, status: "Completed" },
            { id: "p3", name: "Skyline Greens", location: "Baner, Pune", plots: 60, sold: 12, status: "Active" },
            { id: "p4", name: "Skyline Valley", location: "Kharadi, Pune", plots: 36, sold: 0, status: "Upcoming" },
        ],
        stats: { totalLeads: 142, conversionRate: 18, responseRate: 92, avgResponseTime: "2.4 hrs", totalRevenue: "₹2.4L", rating: 4.6 },
        suspensionHistory: [],
    },
    {
        id: "2", name: "Heritage Builders", rera: "RERA/MH/2025/005678", city: "Mumbai",
        phone: "+91 98765 11111", email: "contact@heritage.in", website: "",
        gst: "27AABCH2345C1ZA", established: "2022",
        status: "Pending", joinedDate: "2026-02-28",
        projects: [],
        stats: { totalLeads: 0, conversionRate: 0, responseRate: 0, avgResponseTime: "—", totalRevenue: "₹0", rating: 0 },
        suspensionHistory: [],
    },
];

export default function AdminBuilderDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const builder = mockBuilders.find((b) => b.id === id) || mockBuilders[0]; // Fallback for demo

    let totalPlots = 0;
    let totalSold = 0;
    for (const p of builder.projects) { totalPlots += p.plots; totalSold += p.sold; }

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto pb-20">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <Button variant="ghost" className="h-10 pl-0 hover:bg-transparent text-muted-foreground hover:text-primary gap-2 font-bold uppercase text-[10px] tracking-widest" onClick={() => router.back()}>
                            <ArrowLeft className="h-4 w-4" /> Back to Nexus
                        </Button>
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="h-20 w-20 rounded-[2rem] bg-secondary flex items-center justify-center text-primary border-4 border-background shadow-2xl">
                                <Building2 className="h-10 w-10 text-primary" />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-4xl font-heading font-bold tracking-tighter">{builder.name}</h1>
                                    <Badge className={`${builder.status === 'Approved' ? 'bg-success' : 'bg-warning'} text-white font-bold text-[9px] uppercase tracking-widest px-3 h-7 rounded-lg`}>
                                        {builder.status}
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-4 text-muted-foreground font-bold text-sm italic">
                                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary/40" /> {builder.city} Operations</span>
                                    <span className="h-1 w-1 rounded-full bg-border" />
                                    <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-primary/40" /> Registered {builder.joinedDate}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        {builder.status === "Pending" ? (
                            <>
                                <Button className="h-14 px-8 rounded-2xl bg-success hover:bg-success/90 font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-success/10">Authorize Node</Button>
                                <Button variant="outline" className="h-14 px-8 rounded-2xl border-border/60 hover:bg-destructive/10 hover:text-destructive font-bold text-[10px] uppercase tracking-widest">Reject Access</Button>
                            </>
                        ) : (
                            <Button variant="outline" className="h-14 px-8 rounded-2xl border-destructive/40 text-destructive hover:bg-destructive/5 font-bold text-[10px] uppercase tracking-widest gap-2">
                                <Ban className="h-4 w-4" /> Suspend Operations
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Node Identity Card */}
                    <Card className="lg:col-span-1 border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-0">
                            <CardTitle className="text-xl font-heading font-bold tracking-tight flex items-center gap-3">
                                <ShieldCheck className="h-6 w-6 text-primary" /> Node Identity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-6">
                            <div className="space-y-6">
                                {[
                                    { icon: FileText, label: "RERA Registry", value: builder.rera },
                                    { icon: Phone, label: "Primary Comms", value: builder.phone },
                                    { icon: Mail, label: "Digital Mail", value: builder.email },
                                    { icon: Globe, label: "External Node", value: builder.website || "No URL Registered", isLink: true },
                                    { icon: FileText, label: "Tax Identification", value: builder.gst },
                                    { icon: Calendar, label: "Epoch Established", value: builder.established },
                                ].map((item) => (
                                    <div key={item.label} className="group/item">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">{item.label}</p>
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-xl bg-secondary/50 flex items-center justify-center text-primary/60 border border-border/20 group-hover/item:text-primary transition-colors">
                                                <item.icon className="h-5 w-5" />
                                            </div>
                                            <span className={`font-bold text-sm tracking-tight ${item.isLink ? 'text-primary underline cursor-pointer' : ''}`}>
                                                {item.value}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Performance Matrix */}
                    <div className="lg:col-span-2 space-y-10">
                        <div className="grid sm:grid-cols-3 gap-6">
                            {[
                                { label: "Neural Leads", value: builder.stats.totalLeads, icon: Users, color: "text-primary" },
                                { label: "Sync Rate", value: `${builder.stats.conversionRate}%`, icon: TrendingUp, color: "text-accent" },
                                { label: "Pulse Rate", value: `${builder.stats.responseRate}%`, icon: CheckCircle, color: "text-info" },
                            ].map((stat) => (
                                <Card key={stat.label} className="border-border/40 shadow-xl shadow-secondary/5 rounded-[2rem] overflow-hidden group">
                                    <CardContent className="p-8">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl bg-background border border-border/40 ${stat.color} group-hover:scale-110 transition-transform`}>
                                                <stat.icon className="h-5 w-5" />
                                            </div>
                                            <Badge variant="secondary" className="text-[8px] font-bold uppercase tracking-widest">Live</Badge>
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                                        <p className="text-3xl font-heading font-bold tracking-tighter">{stat.value}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Asset Deployment Registry */}
                        <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                            <CardHeader className="p-10 pb-0">
                                <CardTitle className="text-xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <FolderKanban className="h-6 w-6 text-accent" /> Asset Deployment ({builder.projects.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                {builder.projects.length > 0 ? (
                                    <Table>
                                        <TableHeader className="bg-secondary/20">
                                            <TableRow className="border-border/40 h-14 hover:bg-transparent">
                                                <TableHead className="font-bold text-[9px] uppercase tracking-widest text-muted-foreground/60 pl-10">Deployment</TableHead>
                                                <TableHead className="font-bold text-[9px] uppercase tracking-widest text-muted-foreground/60">Location Node</TableHead>
                                                <TableHead className="font-bold text-[9px] uppercase tracking-widest text-muted-foreground/60">Registry</TableHead>
                                                <TableHead className="font-bold text-[9px] uppercase tracking-widest text-muted-foreground/60">Status</TableHead>
                                                <TableHead className="font-bold text-[9px] uppercase tracking-widest text-muted-foreground/60 text-right pr-10">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {builder.projects.map((p) => (
                                                <TableRow key={p.id} className="border-border/20 h-20 hover:bg-secondary/5 transition-colors group">
                                                    <TableCell className="pl-10 font-bold tracking-tight text-md">{p.name}</TableCell>
                                                    <TableCell className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest italic">{p.location}</TableCell>
                                                    <TableCell>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-sm">{p.plots} Slots</span>
                                                            <span className="text-[9px] font-bold text-success uppercase">{p.sold} Secured</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge variant={p.status === "Active" ? "success" : "secondary"} className="text-[8px] font-bold uppercase tracking-widest px-2 h-5 rounded-md">
                                                            {p.status}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="pr-10 text-right">
                                                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary">
                                                            <ExternalLink className="h-4 w-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                ) : (
                                    <div className="py-20 flex flex-col items-center gap-4">
                                        <FolderKanban className="h-12 w-12 text-muted-foreground/20" />
                                        <p className="font-bold text-muted-foreground italic">No active deployments detected in registry</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Audit Trail */}
                        <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                            <CardHeader className="p-10 pb-0">
                                <CardTitle className="text-xl font-heading font-bold tracking-tight flex items-center gap-3">
                                    <History className="h-6 w-6 text-muted-foreground" /> Operational Audit Trail
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-10 pt-8">
                                <div className="flex flex-col items-center justify-center py-10 bg-secondary/10 rounded-[2rem] border border-dashed border-border/60">
                                    <ShieldCheck className="h-10 w-10 text-success mb-4 opacity-40" />
                                    <p className="font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground">Clean Record Authenticated</p>
                                    <p className="text-[10px] font-bold text-muted-foreground/60 mt-1 italic">No suspension logs found for this entity</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
