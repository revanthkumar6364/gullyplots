"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Building2,
    FolderKanban,
    Grid3X3,
    Users,
    AlertTriangle,
    CheckCircle,
    Clock,
    TrendingUp,
    ArrowUpRight,
    ShieldCheck,
    Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const stats = [
    { label: "Total Builders", value: "214", icon: Building2, color: "text-primary", trend: "+12%" },
    { label: "Active Projects", value: "89", icon: FolderKanban, color: "text-success", trend: "+5%" },
    { label: "Total Plots", value: "5,204", icon: Grid3X3, color: "text-accent", trend: "+18%" },
    { label: "Monthly Leads", value: "1,847", icon: Users, color: "text-info", trend: "+24%" },
];

const initialApprovals = [
    { id: "1", name: "Heritage Builders", type: "Builder", date: "2026-02-25", status: "Pending" },
    { id: "2", name: "Heritage Greens - Kharadi", type: "Project", date: "2026-02-24", status: "Pending" },
    { id: "3", name: "Metro Developers", type: "Builder", date: "2026-02-23", status: "Pending" },
    { id: "4", name: "Palm City Phase III", type: "Project", date: "2026-02-22", status: "Pending" },
];

export default function AdminDashboardPage() {
    const [approvals, setApprovals] = useState(initialApprovals);
    const { toast } = useToast();

    const handleApprove = (id: string, name: string) => {
        setApprovals(approvals.filter((a) => a.id !== id));
        toast({ title: "Authorized", description: `"${name}" has been cleared for production usage.` });
    };

    const handleReject = (id: string, name: string) => {
        setApprovals(approvals.filter((a) => a.id !== id));
        toast({ title: "Entry Purged", description: `"${name}" has been blocked and removed from the queue.`, variant: "destructive" });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="page-title">Admin Dashboard</h1>
                        <p className="page-subtitle">Platform-wide oversight and governance</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="h-12 border-border/60 rounded-xl font-bold px-6 gap-2 hover:bg-secondary/50">
                            <Activity className="h-4 w-4" /> System Health: Optimal
                        </Button>
                    </div>
                </div>

                {/* Neural Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={s.label}
                        >
                            <Card className="hover:shadow-3xl transition-all duration-500 border-border/40 hover:border-primary/20 rounded-[2rem] overflow-hidden group">
                                <CardContent className="p-8">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-4 rounded-2xl bg-secondary/50 ${s.color} group-hover:scale-110 transition-transform`}>
                                            <s.icon className="h-6 w-6" />
                                        </div>
                                        <Badge variant="outline" className="border-success/20 text-success text-[8px] font-bold uppercase tracking-widest px-2 group-hover:bg-success/10 transition-colors">
                                            <ArrowUpRight className="h-2 w-2 mr-1" /> {s.trend}
                                        </Badge>
                                    </div>
                                    <p className="label-caps mb-1">{s.label}</p>
                                    <p className="stat-number tabular-nums">{s.value}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Approval Queue */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-0 flex flex-row items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle className="section-title flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-warning" /> Approval Queue
                                </CardTitle>
                                <p className="page-subtitle">Items awaiting clearance</p>
                            </div>
                            <Badge className="bg-warning/10 text-warning border-warning/20 font-bold h-8 px-4 rounded-xl text-[10px] uppercase tracking-widest">{approvals.length} Pending</Badge>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-4">
                            <AnimatePresence mode="popLayout">
                                {approvals.length === 0 && (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10 space-y-4">
                                        <div className="h-16 w-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                                            <CheckCircle className="h-8 w-8 text-success" />
                                        </div>
                                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Queue is currently clear</p>
                                    </motion.div>
                                )}
                                {approvals.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="flex items-center justify-between p-6 rounded-[1.5rem] bg-secondary/10 border border-border/20 group hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <div className="space-y-1">
                                            <p className="card-title">{item.name}</p>
                                            <p className="label-caps flex items-center gap-2">
                                                <span className={`${item.type === "Builder" ? "text-primary" : "text-accent"}`}>{item.type}</span>
                                                <span className="h-1 w-1 bg-muted-foreground/30 rounded-full" />
                                                <span>{item.date}</span>
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                className="h-10 px-6 rounded-xl font-bold text-[9px] uppercase tracking-widest bg-success hover:bg-success/90 shadow-lg shadow-success/20"
                                                onClick={() => handleApprove(item.id, item.name)}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                variant="outline"
                                                className="h-10 px-6 rounded-xl font-bold text-[9px] uppercase tracking-widest border-border/60 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                                                onClick={() => handleReject(item.id, item.name)}
                                            >
                                                Reject
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </CardContent>
                    </Card>

                    {/* System Observability Alerts */}
                    <Card className="border-border/40 shadow-2xl shadow-secondary/10 rounded-[2.5rem] overflow-hidden">
                        <CardHeader className="p-10 pb-0">
                            <div className="space-y-1">
                                <CardTitle className="section-title flex items-center gap-2">
                                    <ShieldCheck className="h-5 w-5 text-primary" /> Alerts
                                </CardTitle>
                                <p className="page-subtitle">Live platform telemetry</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-10 pt-8 space-y-4">
                            {[
                                { msg: "42 plots haven't been updated in 30+ days", severity: "warning", time: "12m ago" },
                                { msg: "3 builder accounts flagged for documentation gaps", severity: "destructive", time: "45m ago" },
                                { msg: "Neural Match threshold set at 60% optimal", severity: "info", time: "1h ago" },
                                { msg: "12 new builders registered in current cycle", severity: "success", time: "3h ago" },
                                { msg: "API throughput within nominal parameters", severity: "success", time: "5h ago" },
                            ].map((alert, i) => (
                                <div key={i} className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-secondary/10 group hover:bg-secondary/20 transition-all">
                                    <div className="mt-1">
                                        {alert.severity === "success" ? <CheckCircle className="h-5 w-5 text-success" /> :
                                            alert.severity === "destructive" ? <AlertTriangle className="h-5 w-5 text-destructive" /> :
                                                alert.severity === "warning" ? <AlertTriangle className="h-5 w-5 text-warning" /> :
                                                    <Activity className="h-5 w-5 text-info" />}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-bold leading-snug">{alert.msg}</p>
                                        <p className="label-caps">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
