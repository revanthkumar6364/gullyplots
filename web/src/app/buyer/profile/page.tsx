"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, User, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const CONTACT_MODES = ["Phone", "Email", "WhatsApp"];
const CITY_OPTIONS = ["Pune", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Delhi NCR"];

export default function BuyerProfilePage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [profile, setProfile] = useState({
        name: user?.name || "Rahul Sharma",
        phone: user?.phone || "+91 98765 43210",
        email: user?.email || "buyer@gullyplots.com",
        preferredContact: "Phone",
        city: "Pune",
    });

    const handleSave = () => {
        if (!profile.name || !profile.phone || !profile.email) {
            toast({ title: "Validation Failure", description: "Identity, Phone, and Email nodes must be populated.", variant: "destructive" });
            return;
        }
        toast({ title: "Identity Synchronized", description: "Personal parameters updated across the global network." });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 max-w-5xl mx-auto">
                <div>
                    <h1 className="text-4xl font-heading font-bold tracking-tighter">Identity Core</h1>
                    <p className="text-muted-foreground font-bold text-lg">Manage your acquisition profile and contact nodes</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Visual Identity Card */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <Card className="border-border/50 overflow-hidden shadow-2xl shadow-secondary/20 rounded-[2.5rem]">
                            <CardHeader className="bg-secondary/10 border-b border-border/50 p-8">
                                <CardTitle className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground text-center">Visual Signifier</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-10 pb-12 flex flex-col items-center gap-6">
                                <div className="h-40 w-40 rounded-[3rem] bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-6xl font-bold shadow-2xl shadow-primary/30 rotate-3 hover:rotate-0 transition-transform duration-500">
                                    {profile.name.charAt(0)}
                                </div>
                                <div className="text-center space-y-2">
                                    <h3 className="text-2xl font-heading font-bold">{profile.name}</h3>
                                    <div className="flex items-center justify-center gap-2">
                                        <ShieldCheck className="h-4 w-4 text-success" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Certified Buyer Node</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Parameter Matrix */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
                        <Card className="border-border/50 shadow-3xl shadow-secondary/10 rounded-[2.5rem]">
                            <CardHeader className="bg-secondary/5 border-b border-border/50 p-8">
                                <CardTitle className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Parameter Matrix</CardTitle>
                            </CardHeader>
                            <CardContent className="p-10">
                                <div className="grid sm:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Full Nomenclature</Label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
                                            <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="h-14 pl-12 rounded-2xl font-bold border-border/40 focus:ring-accent" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Contact Protocol (Phone)</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
                                            <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="h-14 pl-12 rounded-2xl font-bold border-border/40" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Digital Mail Node</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
                                            <Input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="h-14 pl-12 rounded-2xl font-bold border-border/40" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Communication Preference</Label>
                                        <Select value={profile.preferredContact} onValueChange={(v) => setProfile({ ...profile, preferredContact: v })}>
                                            <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background"><SelectValue /></SelectTrigger>
                                            <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                                {CONTACT_MODES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-3 sm:col-span-2">
                                        <Label className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground pl-1">Geographic Operations Node (City)</Label>
                                        <Select value={profile.city} onValueChange={(v) => setProfile({ ...profile, city: v })}>
                                            <SelectTrigger className="h-14 rounded-2xl font-bold border-border/40 bg-background">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-5 w-5 text-muted-foreground/50" />
                                                    <SelectValue />
                                                </div>
                                            </SelectTrigger>
                                            <SelectContent className="rounded-2xl border-none shadow-3xl font-bold">
                                                {CITY_OPTIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="mt-12 flex justify-end">
                                    <Button className="h-16 px-12 gradient-primary rounded-2xl font-bold text-md gap-3 shadow-xl shadow-primary/30 hover:scale-105 transition-transform" onClick={handleSave}>
                                        <Save className="h-6 w-6" /> Commit Identity Changes
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </DashboardLayout>
    );
}
