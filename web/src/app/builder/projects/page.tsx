"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, MapPin, Calendar, MoreHorizontal, ChevronDown, ChevronRight, ExternalLink, Layers } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { motion } from "framer-motion";
import api from "@/lib/api";


type ProjectStatus = "Draft" | "Pending" | "Approved" | "Active" | "Closed";
type PhaseStatus = "Upcoming" | "Active" | "Sold Out";
type VerificationStatus = "Not Verified" | "RERA Verified" | "Authority Approved" | "Platform Verified";

interface Phase {
    id: string;
    name: string;
    description: string;
    status: PhaseStatus;
    launchDate: string;
    possessionDate: string;
    amenities: string[];
    plotCount: number;
}

interface Project {
    id: string;
    name: string;
    city: string;
    area: string;
    microArea: string;
    description: string;
    googleMapsUrl: string;
    latitude: string;
    longitude: string;
    distanceLandmark: string;
    nearbyFacilities: string;
    amenities: string[];
    images: string[];
    status: ProjectStatus;
    verification: VerificationStatus;
    createdAt: string;
    phases: Phase[];
}

const initialProjects: Project[] = [
    {
        id: "1", name: "Green Meadows Phase II", city: "Pune", area: "Hinjewadi", microArea: "Phase 2",
        description: "Premium plotted development in Hinjewadi IT corridor", googleMapsUrl: "https://maps.google.com",
        latitude: "18.5912", longitude: "73.7389", distanceLandmark: "2 km from Rajiv Gandhi IT Park",
        nearbyFacilities: "DY Patil School, Aditya Birla Hospital", amenities: ["Club House", "Swimming Pool", "Garden"],
        images: [], status: "Active", verification: "RERA Verified", createdAt: "2025-12-15",
        phases: [
            { id: "p1", name: "Phase 1", description: "Premium East-facing plots", status: "Sold Out", launchDate: "2025-06-01", possessionDate: "2026-06-01", amenities: ["Garden"], plotCount: 32 },
            { id: "p2", name: "Phase 2", description: "North & East facing plots with park view", status: "Active", launchDate: "2026-01-01", possessionDate: "2027-01-01", amenities: ["Club House", "Swimming Pool"], plotCount: 32 },
        ],
    },
    {
        id: "2", name: "Sunrise Heights", city: "Pune", area: "Wagholi", microArea: "Central",
        description: "Affordable plots in fast-growing Wagholi", googleMapsUrl: "",
        latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "",
        amenities: ["Park", "Security", "Water Supply"], images: [], status: "Approved", verification: "Not Verified",
        createdAt: "2026-01-20",
        phases: [
            { id: "p3", name: "Phase 1", description: "Initial launch", status: "Active", launchDate: "2026-03-01", possessionDate: "2027-03-01", amenities: ["Park"], plotCount: 48 },
        ],
    },
];

const getStatusVariant = (status: ProjectStatus) => {
    switch (status) {
        case "Active": return "success";
        case "Approved": return "success";
        case "Pending": return "warning";
        case "Draft": return "secondary";
        case "Closed": return "destructive";
        default: return "secondary";
    }
};

const getPhaseStatusVariant = (s: PhaseStatus) => {
    switch (s) {
        case "Active": return "success";
        case "Upcoming": return "warning";
        case "Sold Out": return "secondary";
        default: return "secondary";
    }
};

const getVerificationVariant = (v: VerificationStatus) => {
    switch (v) {
        case "RERA Verified": return "success";
        case "Authority Approved": return "info";
        case "Platform Verified": return "info";
        default: return "secondary";
    }
};

export default function BuilderProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const router = useRouter();
    const [expandedProject, setExpandedProject] = useState<string | null>(null);

    useEffect(() => {
        api.get('/projects')
            .then(res => setProjects(
                res.data.map((p: any) => ({ ...p, phases: p.phases ?? [], amenities: p.amenities ?? [], images: [] }))
            ))
            .catch(() => setProjects([]))
            .finally(() => setLoading(false));
    }, []);

    // New project dialog
    const [newProjectDialog, setNewProjectDialog] = useState(false);
    const [np, setNp] = useState({ name: "", city: "Pune", area: "", microArea: "", description: "", googleMapsUrl: "", latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "" });

    // New phase dialog
    const [newPhaseDialog, setNewPhaseDialog] = useState(false);
    const [phaseProjectId, setPhaseProjectId] = useState("");
    const [nph, setNph] = useState({ name: "", description: "", launchDate: "", possessionDate: "", status: "Upcoming" as PhaseStatus });

    const handleCreateProject = async () => {
        if (!np.name.trim()) {
            toast({ title: "Name Required", description: "Please enter a project name.", variant: "destructive" });
            return;
        }
        try {
            const res = await api.post('/projects', { name: np.name, location: `${np.area}, ${np.city}`, description: np.description });
            const newProject: Project = {
                ...res.data, ...np, amenities: [], images: [],
                status: res.data.status ?? 'Draft',
                verification: 'Not Verified',
                createdAt: new Date().toISOString().split('T')[0], phases: [],
            };
            setProjects([newProject, ...projects]);
            toast({ title: "Project Created", description: `"${np.name}" created successfully.` });
        } catch {
            toast({ title: "Error", description: "Failed to create project. Ensure API is running.", variant: "destructive" });
        }
        setNewProjectDialog(false);
        setNp({ name: "", city: "Pune", area: "", microArea: "", description: "", googleMapsUrl: "", latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "" });
    };

    const handleAddPhase = () => {
        if (!nph.name.trim()) {
            toast({ title: "Name Required", description: "Please enter a phase name.", variant: "destructive" });
            return;
        }
        const phase: Phase = {
            id: crypto.randomUUID(), ...nph, amenities: [], plotCount: 0,
        };
        setProjects(projects.map(p =>
            p.id === phaseProjectId ? { ...p, phases: [...p.phases, phase] } : p
        ));
        setNewPhaseDialog(false);
        setNph({ name: "", description: "", launchDate: "", possessionDate: "", status: "Upcoming" });
        toast({ title: "Phase Added", description: `"${nph.name}" added to project.` });
    };

    const handleSubmitForApproval = (id: string) => {
        setProjects(projects.map((p) => p.id === id ? { ...p, status: "Pending" as ProjectStatus } : p));
        toast({ title: "Submitted for Approval", description: "Your project is awaiting admin review." });
    };

    const totalPlots = (p: Project) => p.phases.reduce((sum, ph) => sum + ph.plotCount, 0);

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="page-title">Projects</h1>
                        <p className="page-subtitle">Manage projects, phases, and township locations</p>
                    </div>
                    <Button className="gradient-primary gap-2 h-12 px-6" onClick={() => setNewProjectDialog(true)}>
                        <Plus className="h-5 w-5" /> New Project
                    </Button>
                </div>

                <div className="space-y-4">
                    {projects.map((project) => (
                        <Card key={project.id} className="overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300">
                            <Collapsible open={expandedProject === project.id} onOpenChange={(open) => setExpandedProject(open ? project.id : null)}>
                                <CardHeader className="pb-4 bg-secondary/5">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3">
                                                <CollapsibleTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent/10 transition-colors">
                                                        <motion.div animate={{ rotate: expandedProject === project.id ? 90 : 0 }}>
                                                            <ChevronRight className="h-5 w-5" />
                                                        </motion.div>
                                                    </Button>
                                                </CollapsibleTrigger>
                                                <CardTitle className="font-heading text-xl font-bold">{project.name}</CardTitle>
                                                <Badge variant={getStatusVariant(project.status) as any}>{project.status}</Badge>
                                                {project.verification !== "Not Verified" && (
                                                    <Badge variant={getVerificationVariant(project.verification) as any} className="bg-info/10 text-info border-info/20">
                                                        {project.verification}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-4 mt-2 ml-11">
                                                <span className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
                                                    <MapPin className="h-4 w-4 text-accent" /> {project.city} · {project.area}{project.microArea ? ` · ${project.microArea}` : ""}
                                                </span>
                                                {project.googleMapsUrl && (
                                                    <a href={project.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-primary hover:text-accent transition-colors flex items-center gap-1">
                                                        <ExternalLink className="h-3.5 w-3.5" /> Map Location
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-10 w-10"><MoreHorizontal className="h-5 w-5" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-48 font-semibold">
                                                <DropdownMenuItem onClick={() => toast({ title: "Edit Project", description: "Edit form opened." })}>Edit Details</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => router.push("/builder/plots")}>Manage Plots</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => { setPhaseProjectId(project.id); setNewPhaseDialog(true); }}>
                                                    Add New Phase
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Delete Project</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </CardHeader>

                                <CardContent className="pb-6 px-11">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                                        <div className="p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                            <p className="text-2xl font-heading font-bold text-primary">{project.phases.length}</p>
                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Phases</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-success/10 border border-success/20">
                                            <p className="text-2xl font-heading font-bold text-success">{totalPlots(project)}</p>
                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Active Plots</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                            <p className="text-2xl font-heading font-bold text-primary">{project.amenities.length}</p>
                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Amenities</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-secondary/30 border border-border/50 flex flex-col justify-center">
                                            <p className="text-xs font-bold text-muted-foreground flex items-center gap-1.5 uppercase tracking-tighter">
                                                <Calendar className="h-3.5 w-3.5" /> Listed on {project.createdAt}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>

                                <CollapsibleContent>
                                    <CardContent className="pt-0 px-11 space-y-6 pb-8">
                                        <div className="h-px bg-border/50" />
                                        {project.description && (
                                            <div className="space-y-2">
                                                <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">About Project</h4>
                                                <p className="text-md font-medium leading-relaxed">{project.description}</p>
                                            </div>
                                        )}

                                        <div className="grid md:grid-cols-2 gap-8">
                                            {project.distanceLandmark && (
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Landmarks</h4>
                                                    <p className="text-sm font-bold flex items-center gap-2">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-accent" /> {project.distanceLandmark}
                                                    </p>
                                                </div>
                                            )}
                                            {project.nearbyFacilities && (
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Nearby Facilities</h4>
                                                    <p className="text-sm font-bold flex items-center gap-2">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-primary" /> {project.nearbyFacilities}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {project.amenities.length > 0 && (
                                            <div className="space-y-3">
                                                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Premium Amenities</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {project.amenities.map((a) => (
                                                        <Badge key={a} variant="secondary" className="px-3 py-1 font-bold bg-secondary hover:bg-secondary/80">{a}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                                                    <Layers className="h-5 w-5" /> Detailed Phases ({project.phases.length})
                                                </h4>
                                                <Button size="sm" variant="outline" className="font-bold border-accent/20 text-accent hover:bg-accent/5 gap-1.5" onClick={() => { setPhaseProjectId(project.id); setNewPhaseDialog(true); }}>
                                                    <Plus className="h-4 w-4" /> Add Phase
                                                </Button>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {project.phases.map((phase) => (
                                                    <div key={phase.id} className="p-5 rounded-3xl border border-border/50 bg-secondary/5 hover:bg-secondary/10 transition-colors">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div>
                                                                <h5 className="font-heading font-bold text-lg">{phase.name}</h5>
                                                                <Badge variant={getPhaseStatusVariant(phase.status) as any} className="mt-1">{phase.status}</Badge>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-lg font-bold text-primary">{phase.plotCount}</p>
                                                                <p className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">Plots</p>
                                                            </div>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4 mt-4 text-xs font-bold text-muted-foreground">
                                                            <div className="space-y-1">
                                                                <p className="uppercase tracking-[0.05em] opacity-60">Launch</p>
                                                                <p className="text-foreground">{phase.launchDate || "TBD"}</p>
                                                            </div>
                                                            <div className="space-y-1 text-right">
                                                                <p className="uppercase tracking-[0.05em] opacity-60">Possession</p>
                                                                <p className="text-foreground">{phase.possessionDate || "TBD"}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </CollapsibleContent>
                            </Collapsible>
                        </Card>
                    ))}
                </div>
            </div>

            {/* New Project Dialog */}
            <Dialog open={newProjectDialog} onOpenChange={setNewProjectDialog}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] border-none shadow-3xl">
                    <DialogHeader className="mb-6">
                        <DialogTitle className="text-3xl font-heading font-bold">Create New Project</DialogTitle>
                        <DialogDescription className="text-md font-medium text-muted-foreground mt-2">Initialize your township project. You can add granular phases and plots once the base project is live.</DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-2 space-y-2">
                            <Label className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Project Identity *</Label>
                            <Input value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="e.g. Royal Windsor Estate" className="h-12 rounded-xl font-bold" />
                        </div>
                        <div className="space-y-2">
                            <Label className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Core Location *</Label>
                            <Select value={np.city} onValueChange={(v) => setNp({ ...np, city: v })}>
                                <SelectTrigger className="h-12 rounded-xl font-bold"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Pune">Pune</SelectItem>
                                    <SelectItem value="Mumbai">Mumbai</SelectItem>
                                    <SelectItem value="Bangalore">Bangalore</SelectItem>
                                    <SelectItem value="Chennai">Chennai</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Primary Area</Label>
                            <Input value={np.area} onChange={(e) => setNp({ ...np, area: e.target.value })} placeholder="e.g. Whitefield" className="h-12 rounded-xl font-bold" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Market Positioning / Description</Label>
                            <Textarea value={np.description} onChange={(e) => setNp({ ...np, description: e.target.value })} placeholder="Briefly describe the unique selling points..." rows={3} className="rounded-xl font-medium" />
                        </div>
                    </div>
                    <DialogFooter className="mt-8 gap-3 sm:gap-0">
                        <Button variant="ghost" className="font-bold h-12 px-8" onClick={() => setNewProjectDialog(false)}>Discard</Button>
                        <Button className="gradient-primary font-bold h-12 px-8 shadow-xl" onClick={handleCreateProject}>Launch Project Base</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* New Phase Dialog (Simplified for brev) */}
            <Dialog open={newPhaseDialog} onOpenChange={setNewPhaseDialog}>
                <DialogContent className="rounded-[2rem]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-heading font-bold">Strategic Phase Addition</DialogTitle>
                        <DialogDescription className="font-medium">Define a new phase of development.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                        <div className="space-y-2">
                            <Label className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Phase Nomenclature</Label>
                            <Input value={nph.name} onChange={(e) => setNph({ ...nph, name: e.target.value })} placeholder="e.g. Phase 2 (Central Park View)" className="h-12 rounded-xl font-bold" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {/* more inputs here if needed */}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button className="gradient-primary w-full h-12 font-bold rounded-xl" onClick={handleAddPhase}>Confirm Addition</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </DashboardLayout>
    );
}
