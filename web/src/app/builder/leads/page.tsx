"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Users, TrendingUp, Target, Zap, ChevronRight, Phone, Mail, MapPin } from "lucide-react";

interface Lead {
    id: string;
    buyer: string;
    phone: string;
    plot: string;
    project: string;
    matchScore: number;
    status: string;
    intent: string;
    createdAt: string;
}

const initialLeads: Lead[] = [
    { id: "1", buyer: "Rahul Sharma", phone: "+91 987****10", plot: "A-12", project: "Green Meadows", matchScore: 92, status: "New", intent: "High", createdAt: "2026-02-25" },
    { id: "2", buyer: "Priya Mehta", phone: "+91 987****20", plot: "B-05", project: "Green Meadows", matchScore: 85, status: "Contacted", intent: "High", createdAt: "2026-02-24" },
    { id: "3", buyer: "Vikram Kumar", phone: "+91 876****30", plot: "C-22", project: "Sunrise Heights", matchScore: 78, status: "Site Visit Scheduled", intent: "Medium", createdAt: "2026-02-23" },
    { id: "4", buyer: "Anita Desai", phone: "+91 765****40", plot: "A-03", project: "Sunrise Heights", matchScore: 71, status: "New", intent: "Medium", createdAt: "2026-02-22" },
];

const statusOptions = ["New", "Contacted", "Site Visit Scheduled", "Converted", "Lost"];

const getIntentVariant = (i: string) => i === "High" ? "success" : i === "Medium" ? "warning" : "secondary";
const getStatusVariant = (s: string) => {
    switch (s) {
        case "New": return "warning";
        case "Contacted": return "info";
        case "Site Visit Scheduled": return "success";
        case "Converted": return "success";
        case "Lost": return "destructive";
        default: return "secondary";
    }
};

export default function BuilderLeadsPage() {
    const [statusFilter, setStatusFilter] = useState("all");
    const [leads, setLeads] = useState(initialLeads);
    const { toast } = useToast();

    const filtered = leads.filter((l) => statusFilter === "all" || l.status === statusFilter);

    const handleUpdateStatus = (leadId: string, currentStatus: string) => {
        const currentIdx = statusOptions.indexOf(currentStatus);
        const nextStatus = statusOptions[Math.min(currentIdx + 1, statusOptions.length - 1)];
        if (nextStatus === currentStatus) {
            toast({ title: "Final Stage Reached", description: "This lead is already at the maximum conversion stage." });
            return;
        }
        setLeads(leads.map((l) => l.id === leadId ? { ...l, status: nextStatus } : l));
        toast({ title: "Intelligence Updated", description: `Lead status escalated to "${nextStatus}".` });
    };

    return (
        <DashboardLayout>
            <div className="space-y-8 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Buyer Intelligence</h1>
                        <p className="text-muted-foreground font-medium text-lg">Real-time matching engine output and engagement funnel</p>
                    </div>
                    <div className="flex gap-2">
                        <Button className="gradient-primary h-12 px-8 font-bold rounded-2xl shadow-xl shadow-primary/20">
                            Generate Analytics Report
                        </Button>
                    </div>
                </div>

                {/* Lead Analytics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: "Active Pursuits", value: leads.length, icon: Users, color: "primary" },
                        { label: "High Intent Ops", value: leads.filter(l => l.intent === "High").length, icon: Target, color: "accent" },
                        { label: "Conversion Flow", value: "24%", icon: TrendingUp, color: "success" },
                        { label: "Avg Velocity", value: "2.4h", icon: Zap, color: "info" },
                    ].map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-border/50 hover:border-border transition-all group hover:shadow-2xl hover:shadow-secondary/20 rounded-[2rem] overflow-hidden">
                                <CardContent className="p-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-2xl bg-${s.color === "primary" ? "primary" : s.color}/10`}>
                                            <s.icon className={`h-6 w-6 text-${s.color === "primary" ? "primary" : s.color}`} />
                                        </div>
                                        <Badge variant="secondary" className="bg-secondary/50 text-[10px] uppercase font-bold tracking-widest">+12%</Badge>
                                    </div>
                                    <p className="text-3xl font-heading font-bold">{s.value}</p>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.label}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <Card className="border-none shadow-3xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-10 bg-secondary/10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <CardTitle className="font-heading text-2xl font-bold">Lead Registry</CardTitle>
                            <p className="text-muted-foreground font-bold mt-1">Filtering {filtered.length} active opportunities</p>
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full md:w-72 h-14 rounded-2xl font-bold border-none bg-background shadow-inner px-8">
                                <SelectValue placeholder="Engagement Status" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                <SelectItem value="all">Complete Funnel</SelectItem>
                                <SelectItem value="New">Fresh Leads</SelectItem>
                                <SelectItem value="Contacted">Active Dialog</SelectItem>
                                <SelectItem value="Site Visit Scheduled">Field Verification</SelectItem>
                                <SelectItem value="Converted">Closed Wins</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-secondary/5">
                                    <TableRow className="border-none">
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest pl-10 h-16">Buyer Identity</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-16">Interest Vector</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-16">Match Engine</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-16">Intent Matrix</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-16">Status</TableHead>
                                        <TableHead className="font-bold text-[10px] uppercase tracking-widest h-16 text-right pr-10">Operations</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <AnimatePresence mode="popLayout">
                                        {filtered.map((lead) => (
                                            <motion.tr
                                                layout
                                                key={lead.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="group hover:bg-accent/5 transition-colors border-b border-border/30"
                                            >
                                                <TableCell className="pl-10 h-24">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                                                            {lead.buyer.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-heading font-bold text-lg text-foreground">{lead.buyer}</p>
                                                            <div className="flex items-center gap-3 mt-1 underline-offset-4 decoration-primary/30">
                                                                <span className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Phone className="h-3 w-3" /> {lead.phone}</span>
                                                                <span className="text-[10px] font-bold uppercase text-accent/80 ml-2">{lead.createdAt}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-bold text-md flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" /> {lead.plot}</p>
                                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-tight">{lead.project}</p>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-12 h-1.5 bg-secondary rounded-full overflow-hidden">
                                                            <motion.div initial={{ width: 0 }} animate={{ width: `${lead.matchScore}%` }} className="h-full bg-primary" />
                                                        </div>
                                                        <span className="font-bold text-primary text-sm">{lead.matchScore}%</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell><Badge variant={getIntentVariant(lead.intent) as any} className="rounded-full px-4 h-7 text-[10px] font-bold uppercase tracking-widest">{lead.intent}</Badge></TableCell>
                                                <TableCell><Badge variant={getStatusVariant(lead.status) as any} className="rounded-full px-4 h-7 text-[10px] font-bold uppercase tracking-widest shadow-sm">{lead.status}</Badge></TableCell>
                                                <TableCell className="text-right pr-10">
                                                    <Button
                                                        variant="ghost"
                                                        className="h-12 w-12 rounded-2xl text-muted-foreground hover:bg-accent hover:text-white transition-all p-0"
                                                        onClick={() => handleUpdateStatus(lead.id, lead.status)}
                                                    >
                                                        <ChevronRight className="h-6 w-6" />
                                                    </Button>
                                                </TableCell>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
