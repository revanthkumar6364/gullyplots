"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Users, Eye, Star, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
    id: string;
    type: "new_lead" | "repeat_view" | "high_intent" | "system";
    title: string;
    description: string;
    timestamp: string;
    read: boolean;
    priority: "low" | "medium" | "high";
}

const initialNotifications: Notification[] = [
    { id: "1", type: "new_lead", title: "Strategic Lead Opportunity", description: "Rahul Sharma is prepared to move on Plot A-12, Green Meadows. High match detected (92%).", timestamp: "1 hour ago", read: false, priority: "high" },
    { id: "2", type: "high_intent", title: "High Engagement Alert", description: "Priya Mehta has engaged with your listings 8 times in the last 24 hours.", timestamp: "3 hours ago", read: false, priority: "high" },
    { id: "3", type: "repeat_view", title: "Recurrent Interest", description: "Vikram Kumar has viewed Plot C-22 in Sunrise Heights for the 5th time.", timestamp: "6 hours ago", read: true, priority: "medium" },
    { id: "4", type: "system", title: "Listing Optimization Required", description: "12 plots in 'Green Meadows' are lacking recent image updates (30+ days).", timestamp: "2 days ago", read: true, priority: "low" },
];

const getTypeIcon = (type: string) => {
    switch (type) {
        case "new_lead": return <Users className="h-6 w-6 text-primary" />;
        case "repeat_view": return <Eye className="h-6 w-6 text-info" />;
        case "high_intent": return <Star className="h-6 w-6 text-accent" />;
        default: return <Bell className="h-6 w-6 text-warning" />;
    }
};

const getPriorityColor = (p: string) => {
    switch (p) {
        case "high": return "bg-destructive/10 text-destructive";
        case "medium": return "bg-warning/10 text-warning";
        default: return "bg-info/10 text-info";
    }
}

export default function BuilderNotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications);
    const unreadCount = notifications.filter((n) => !n.read).length;

    const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    const markRead = (id: string) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">System Intelligence</h1>
                        <p className="text-muted-foreground font-bold text-lg">Broadcasts and event-driven tactical alerts</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {unreadCount > 0 && (
                            <Button variant="outline" className="h-12 border-border/60 rounded-2xl font-bold px-6 hover:bg-secondary/50 transition-all" onClick={markAllRead}>
                                Acknowledge All ({unreadCount})
                            </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-secondary/30">
                            <Bell className="h-6 w-6 text-primary" />
                        </Button>
                    </div>
                </div>

                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {notifications.map((n, i) => (
                            <motion.div
                                layout
                                key={n.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Card
                                    className={`relative cursor-pointer transition-all duration-300 rounded-[2rem] overflow-hidden group ${!n.read ? "border-primary/40 bg-primary/5 shadow-2xl shadow-primary/10" : "border-border/40 hover:border-border/80"}`}
                                    onClick={() => markRead(n.id)}
                                >
                                    <CardContent className="p-8 flex items-start gap-6">
                                        <div className={`mt-1 p-4 rounded-2xl bg-secondary/50 group-hover:bg-secondary transition-colors`}>
                                            {getTypeIcon(n.type)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                                                <div className="flex items-center gap-3">
                                                    <h3 className={`font-heading font-bold text-xl transition-colors ${!n.read ? "text-primary" : "text-foreground"}`}>
                                                        {n.title}
                                                    </h3>
                                                    {!n.read && (
                                                        <Badge className="bg-primary text-white font-bold text-[10px] uppercase tracking-widest px-3 h-6">Priority: {n.priority}</Badge>
                                                    )}
                                                </div>
                                                <span className="text-sm font-bold text-muted-foreground/60 tabular-nums uppercase tracking-tighter">
                                                    {n.timestamp}
                                                </span>
                                            </div>
                                            <p className="text-md font-bold text-muted-foreground leading-relaxed max-w-2xl">
                                                {n.description}
                                            </p>
                                        </div>
                                        {!n.read && (
                                            <div className="h-4 w-4 rounded-full bg-primary mt-3 shrink-0 shadow-lg shadow-primary/40" />
                                        )}
                                    </CardContent>

                                    {/* Decorative Progress line for unread */}
                                    {!n.read && (
                                        <div className="absolute left-0 top-0 h-full w-1.5 bg-primary" />
                                    )}
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {notifications.length === 0 && (
                    <div className="text-center py-32 space-y-6">
                        <div className="h-24 w-24 bg-secondary/50 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-muted-foreground">Tactical Silence</h3>
                        <p className="text-muted-foreground font-medium">All systems operational. No active alerts.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
