"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, TrendingDown, CheckCircle, AlertTriangle, MapPin, ChevronRight, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
    id: string;
    type: "match" | "price_drop" | "sold" | "system";
    title: string;
    description: string;
    timestamp: string;
    read: boolean;
    plot?: string;
    project?: string;
    priority: "low" | "medium" | "high";
}

const initialNotifications: Notification[] = [
    { id: "1", type: "match", title: "New Neural Match Found", description: "Plot A-12 in Green Meadows Phase II matches your requirement with 92% score.", timestamp: "2 hours ago", read: false, plot: "A-12", project: "Green Meadows Phase II", priority: "high" },
    { id: "2", type: "price_drop", title: "Asset Value Adjustment", description: "Plot B-01 in Sunrise Heights price reduced from ₹38L to ₹36L.", timestamp: "5 hours ago", read: false, plot: "B-01", project: "Sunrise Heights", priority: "high" },
    { id: "3", type: "sold", title: "Asset Liquidation Alert", description: "Plot C-10 in Palm City Phase III that you saved has been sold to another buyer node.", timestamp: "1 day ago", read: true, plot: "C-10", project: "Palm City Phase III", priority: "medium" },
    { id: "4", type: "match", title: "Requirement Sync: 3 Matches", description: "Your requirement for Hinjewadi, Pune has 3 new matching assets detected.", timestamp: "1 day ago", read: true, priority: "low" },
    { id: "5", type: "system", title: "Requirement Life-cycle", description: "Your requirement for Wagholi will expire in 7 days. Calibrate to keep it active.", timestamp: "2 days ago", read: true, priority: "low" },
];

const typeIcon = (type: string) => {
    switch (type) {
        case "match": return <MapPin className="h-6 w-6 text-primary" />;
        case "price_drop": return <TrendingDown className="h-6 w-6 text-success" />;
        case "sold": return <AlertTriangle className="h-6 w-6 text-destructive" />;
        default: return <Bell className="h-6 w-6 text-info" />;
    }
};

export default function BuyerNotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications);
    const unreadCount = notifications.filter((n) => !n.read).length;

    const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    const markRead = (id: string) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-heading font-bold tracking-tighter">Event Streams</h1>
                        <p className="text-muted-foreground font-bold text-lg">Systemic broadcasts and tactical market alerts</p>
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

                <div className="space-y-4 pb-20">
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
                                            {typeIcon(n.type)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                                                <div className="flex items-center gap-3">
                                                    <h3 className={`font-heading font-bold text-xl transition-colors ${!n.read ? "text-primary" : "text-foreground"}`}>
                                                        {n.title}
                                                    </h3>
                                                    {!n.read && (
                                                        <Badge className="bg-primary text-white font-bold text-[8px] uppercase tracking-widest px-3 h-5 rounded-full">New</Badge>
                                                    )}
                                                </div>
                                                <span className="text-sm font-bold text-muted-foreground/60 tabular-nums uppercase tracking-tighter">
                                                    {n.timestamp}
                                                </span>
                                            </div>
                                            <p className="text-md font-bold text-muted-foreground leading-relaxed max-w-2xl">
                                                {n.description}
                                            </p>
                                            {(n.plot || n.project) && (
                                                <div className="mt-4 flex items-center gap-3">
                                                    <Badge variant="secondary" className="bg-secondary/50 text-[10px] font-bold uppercase tracking-tight py-1 px-3 border-none ring-1 ring-border/30">Asset: {n.plot}</Badge>
                                                    <Badge variant="secondary" className="bg-secondary/50 text-[10px] font-bold uppercase tracking-tight py-1 px-3 border-none ring-1 ring-border/30">{n.project}</Badge>
                                                </div>
                                            )}
                                        </div>
                                        {!n.read && (
                                            <div className="h-4 w-4 rounded-full bg-primary mt-3 shrink-0 shadow-lg shadow-primary/40 animate-pulse" />
                                        )}
                                    </CardContent>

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
                            <CheckCircle className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-muted-foreground">Channel Silent</h3>
                        <p className="text-muted-foreground font-medium">Global event stream is currently inactive.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
