"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { FolderKanban, Grid3X3, Users, Eye, ArrowUpRight, Plus, Bell, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BuilderDashboard() {
    const stats = [
        { label: "Projects", value: "3", icon: FolderKanban, color: "text-primary" },
        { label: "Active Plots", value: "45", icon: Grid3X3, color: "text-emerald-medium" },
        { label: "Total Leads", value: "128", icon: Users, color: "text-accent" },
        { label: "Profile Views", value: "1.2k", icon: Eye, color: "text-info" },
    ];

    const recentLeads = [
        { id: 1, name: "John Doe", requirement: "1200 sqft in Hinjewadi", budget: "25-30L", status: "New" },
        { id: 2, name: "Alice Smith", requirement: "1500 sqft in Wagholi", budget: "30-35L", status: "Contacted" },
        { id: 3, name: "Bob Johnson", requirement: "2000 sqft in Kharadi", budget: "40-50L", status: "Site Visit" },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="page-title">Builder Dashboard</h1>
                        <p className="page-subtitle">Manage your projects, plots, and track buyer interest.</p>
                    </div>
                    <Button className="gradient-primary h-11 px-6 shadow-lg shadow-primary/20" asChild>
                        <Link href="/builder/projects">
                            <Plus className="mr-2 h-5 w-5" /> New Project
                        </Link>
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="stat-card group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                                    <stat.icon className="h-5 w-5" />
                                </div>
                                <div className="text-success flex items-center gap-1 text-xs font-bold">
                                    <ArrowUpRight className="h-3 w-3" /> +12%
                                </div>
                            </div>
                            <h3 className="stat-number group-hover:scale-105 transition-transform origin-left">{stat.value}</h3>
                            <p className="label-caps">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Recent Leads */}
                    <section className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-heading font-bold">Recent Leads</h2>
                            <Button variant="link" asChild className="text-accent">
                                <Link href="/builder/leads">View All Leads</Link>
                            </Button>
                        </div>
                        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                            <div className="overflow-x-auto text-sm">
                                <table className="w-full text-left">
                                    <thead className="bg-secondary/50 text-muted-foreground">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Buyer</th>
                                            <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Requirement</th>
                                            <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Budget</th>
                                            <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {recentLeads.map((lead) => (
                                            <tr key={lead.id} className="hover:bg-secondary/30 transition-colors">
                                                <td className="px-6 py-4 font-bold">{lead.name}</td>
                                                <td className="px-6 py-4 text-muted-foreground">{lead.requirement}</td>
                                                <td className="px-6 py-4">{lead.budget}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`status-badge ${lead.status === "New" ? "bg-accent/10 text-accent" :
                                                        lead.status === "Contacted" ? "bg-primary/10 text-primary" :
                                                            "bg-success/10 text-success"
                                                        }`}>
                                                        {lead.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* Quick Stats / Alerts */}
                    <section>
                        <h2 className="text-xl font-heading font-bold mb-6">System Alerts</h2>
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl border border-warning/20 bg-warning/5 flex gap-4">
                                <Bell className="h-5 w-5 text-warning flex-shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-warning-foreground">Subscription Expiring</h4>
                                    <p className="text-xs text-muted-foreground mt-1">Your basic plan expires in 3 days. Renew now to avoid losing leads.</p>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl border border-info/20 bg-info/5 flex gap-4">
                                <CheckCircle2 className="h-5 w-5 text-info flex-shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-info-foreground">Project Approved</h4>
                                    <p className="text-xs text-muted-foreground mt-1">'Sunrise Estate' has been verified and is now live.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </DashboardLayout>
    );
}
