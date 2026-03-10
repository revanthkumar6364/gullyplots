"use client";

import { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Building2, Upload, Save, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function BuilderProfilePage() {
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [profile, setProfile] = useState({
        companyName: "Skyline Developers Pvt. Ltd.",
        rera: "RERA/MH/2024/001234",
        gst: "27AABCS1429B1ZN",
        address: "301, Business Hub, FC Road, Pune - 411004",
        phone: "+91 20 2567 8900",
        email: "info@skylinedev.com",
        description: "Skyline Developers has been delivering premium residential plots and townships across Maharashtra for over 15 years. RERA registered, ISO certified.",
        yearsInBusiness: "15",
    });

    const handleSave = () => {
        toast({ title: "Profile Synchronized", description: "Your company identity has been updated across the network." });
    };

    const handleLogoUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
                toast({ title: "Identity Updated", description: `"${file.name}" is now your active company logo.` });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8 max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-heading font-bold tracking-tight">Corporate Identity</h1>
                        <p className="text-muted-foreground font-medium">Verified builder profile and compliance data</p>
                    </div>
                    <Badge variant="success" className="h-8 px-4 rounded-full font-bold uppercase tracking-widest bg-success/10 text-success border-success/20 animate-pulse">
                        <CheckCircle2 className="h-3.5 w-3.5 mr-2" /> Fully Verified
                    </Badge>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Brand Asset Card */}
                    <div className="space-y-6">
                        <Card className="border-border/50 overflow-hidden shadow-xl shadow-secondary/20">
                            <CardHeader className="bg-secondary/5 border-b border-border/50">
                                <CardTitle className="font-heading text-sm font-bold uppercase tracking-widest text-muted-foreground">Brand Asset</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-8 flex flex-col items-center gap-6">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="h-40 w-40 rounded-3xl bg-secondary/50 flex items-center justify-center border-2 border-dashed border-primary/30 overflow-hidden shadow-inner group relative"
                                >
                                    {logoPreview ? (
                                        <img src={logoPreview} alt="Company logo" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : (
                                        <Building2 className="h-16 w-16 text-primary/40" />
                                    )}
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                                        <Upload className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </motion.div>
                                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                                <Button variant="outline" className="h-12 w-full rounded-2xl font-bold border-border/60 gap-2 hover:bg-primary hover:text-white transition-all shadow-sm" onClick={handleLogoUpload}>
                                    <Upload className="h-4 w-4" /> Swap Identity Logo
                                </Button>
                            </CardContent>
                        </Card>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Compliance Status</h4>
                            <ul className="space-y-3">
                                {[
                                    { label: "RERA ID", status: "Verified" },
                                    { label: "Tax Identification", status: "Active" },
                                    { label: "Business Tenure", status: "15+ Years" }
                                ].map((item) => (
                                    <li key={item.label} className="flex items-center justify-between text-xs">
                                        <span className="font-bold text-muted-foreground">{item.label}</span>
                                        <span className="font-bold text-foreground">{item.status}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Business Intelligence Form */}
                    <Card className="lg:col-span-2 border-border/50 shadow-2xl shadow-secondary/10">
                        <CardHeader className="bg-secondary/5 border-b border-border/50">
                            <CardTitle className="font-heading text-sm font-bold uppercase tracking-widest text-muted-foreground">General Intelligence</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-8">
                            <div className="grid sm:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Company Nomenclature</Label>
                                    <Input value={profile.companyName} onChange={(e) => setProfile({ ...profile, companyName: e.target.value })} className="h-12 rounded-xl font-bold border-border/40 focus:ring-accent" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Regulatory ID (RERA)</Label>
                                    <Input value={profile.rera} onChange={(e) => setProfile({ ...profile, rera: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">GST Registration</Label>
                                    <Input value={profile.gst} onChange={(e) => setProfile({ ...profile, gst: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Operational Tenure (Years)</Label>
                                    <Input type="number" value={profile.yearsInBusiness} onChange={(e) => setProfile({ ...profile, yearsInBusiness: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Primary Contact Phone</Label>
                                    <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Official Communications Mail</Label>
                                    <Input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3 sm:col-span-2">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Headquarters Address</Label>
                                    <Input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} className="h-12 rounded-xl font-bold border-border/40" />
                                </div>
                                <div className="space-y-3 sm:col-span-2">
                                    <Label className="font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground pl-1">Market Position / Descriptive Data</Label>
                                    <Textarea value={profile.description} onChange={(e) => setProfile({ ...profile, description: e.target.value })} rows={4} className="rounded-2xl font-medium border-border/40 leading-relaxed p-4" />
                                </div>
                            </div>
                            <div className="mt-10 flex justify-end">
                                <Button className="h-14 px-10 gradient-primary rounded-2xl font-bold text-md gap-3 shadow-xl shadow-primary/30 hover:scale-105 transition-transform" onClick={handleSave}>
                                    <Save className="h-6 w-6" /> Commit Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
