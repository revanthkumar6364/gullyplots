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
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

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
  {
    id: "3", name: "Heritage Greens", city: "Pune", area: "Kharadi", microArea: "EON IT Park",
    description: "Township near Kharadi IT hub", googleMapsUrl: "",
    latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "",
    amenities: ["Club House"], images: [], status: "Pending", verification: "Not Verified", createdAt: "2026-02-10",
    phases: [],
  },
  {
    id: "4", name: "Royal Gardens", city: "Pune", area: "Baner", microArea: "",
    description: "", googleMapsUrl: "", latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "",
    amenities: [], images: [], status: "Draft", verification: "Not Verified", createdAt: "2026-02-20",
    phases: [],
  },
];

const statusVariant = (status: ProjectStatus) => {
  switch (status) {
    case "Active": return "active" as const;
    case "Approved": return "success" as const;
    case "Pending": return "pending" as const;
    case "Draft": return "secondary" as const;
    case "Closed": return "destructive" as const;
  }
};

const phaseStatusVariant = (s: PhaseStatus) => {
  switch (s) {
    case "Active": return "active" as const;
    case "Upcoming": return "pending" as const;
    case "Sold Out": return "secondary" as const;
  }
};

const verificationVariant = (v: VerificationStatus) => {
  switch (v) {
    case "RERA Verified": return "success" as const;
    case "Authority Approved": return "active" as const;
    case "Platform Verified": return "active" as const;
    default: return "secondary" as const;
  }
};

const BuilderProjects = () => {
  const [projects, setProjects] = useState(initialProjects);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  // New project dialog
  const [newProjectDialog, setNewProjectDialog] = useState(false);
  const [np, setNp] = useState({ name: "", city: "Pune", area: "", microArea: "", description: "", googleMapsUrl: "", latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "" });

  // New phase dialog
  const [newPhaseDialog, setNewPhaseDialog] = useState(false);
  const [phaseProjectId, setPhaseProjectId] = useState("");
  const [nph, setNph] = useState({ name: "", description: "", launchDate: "", possessionDate: "", status: "Upcoming" as PhaseStatus });

  const handleCreateProject = () => {
    if (!np.name.trim()) {
      toast({ title: "Name Required", description: "Please enter a project name.", variant: "destructive" });
      return;
    }
    const newProject: Project = {
      id: crypto.randomUUID(), ...np, amenities: [], images: [],
      status: "Draft", verification: "Not Verified",
      createdAt: new Date().toISOString().split("T")[0], phases: [],
    };
    setProjects([newProject, ...projects]);
    setNewProjectDialog(false);
    setNp({ name: "", city: "Pune", area: "", microArea: "", description: "", googleMapsUrl: "", latitude: "", longitude: "", distanceLandmark: "", nearbyFacilities: "" });
    toast({ title: "Project Created", description: `"${np.name}" created as Draft.` });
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
            <h1 className="text-2xl font-heading font-bold">Projects</h1>
            <p className="text-muted-foreground font-body text-sm">Manage projects, phases, and locations</p>
          </div>
          <Button className="gap-2" onClick={() => setNewProjectDialog(true)}><Plus className="h-4 w-4" /> New Project</Button>
        </div>

        <div className="space-y-4">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <Collapsible open={expandedProject === project.id} onOpenChange={(open) => setExpandedProject(open ? project.id : null)}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                            {expandedProject === project.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                          </Button>
                        </CollapsibleTrigger>
                        <CardTitle className="font-heading text-lg">{project.name}</CardTitle>
                        <Badge variant={statusVariant(project.status)}>{project.status}</Badge>
                        {project.verification !== "Not Verified" && (
                          <Badge variant={verificationVariant(project.verification)} className="text-xs">{project.verification}</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 ml-8">
                        <span className="text-xs font-body text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {project.city} → {project.area}{project.microArea ? ` → ${project.microArea}` : ""}
                        </span>
                        {project.googleMapsUrl && (
                          <a href={project.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-body text-primary hover:underline flex items-center gap-0.5">
                            <ExternalLink className="h-3 w-3" /> Map
                          </a>
                        )}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="font-body" onClick={() => toast({ title: "Edit Project", description: "Edit form opened." })}>Edit Project</DropdownMenuItem>
                        <DropdownMenuItem className="font-body" onClick={() => navigate("/builder/plots")}>Manage Plots</DropdownMenuItem>
                        <DropdownMenuItem className="font-body" onClick={() => { setPhaseProjectId(project.id); setNewPhaseDialog(true); }}>
                          Add Phase
                        </DropdownMenuItem>
                        {project.status === "Draft" && (
                          <DropdownMenuItem className="font-body" onClick={() => handleSubmitForApproval(project.id)}>Submit for Approval</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>

                {/* Summary row */}
                <CardContent className="pb-3">
                  <div className="grid grid-cols-4 gap-3 text-center ml-8">
                    <div className="p-2 rounded-lg bg-secondary">
                      <p className="text-lg font-heading font-bold">{project.phases.length}</p>
                      <p className="text-xs font-body text-muted-foreground">Phases</p>
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-light">
                      <p className="text-lg font-heading font-bold text-emerald-medium">{totalPlots(project)}</p>
                      <p className="text-xs font-body text-muted-foreground">Total Plots</p>
                    </div>
                    <div className="p-2 rounded-lg bg-secondary">
                      <p className="text-lg font-heading font-bold">{project.amenities.length}</p>
                      <p className="text-xs font-body text-muted-foreground">Amenities</p>
                    </div>
                    <div className="p-2 rounded-lg bg-secondary">
                      <p className="text-xs font-body text-muted-foreground mt-1"><Calendar className="h-3 w-3 inline mr-1" />{project.createdAt}</p>
                    </div>
                  </div>
                </CardContent>

                {/* Expanded: Phases */}
                <CollapsibleContent>
                  <CardContent className="pt-0 ml-8 space-y-3">
                    {project.description && (
                      <p className="text-sm font-body text-muted-foreground">{project.description}</p>
                    )}
                    {project.distanceLandmark && (
                      <p className="text-xs font-body text-muted-foreground">📍 {project.distanceLandmark}</p>
                    )}
                    {project.nearbyFacilities && (
                      <p className="text-xs font-body text-muted-foreground">🏫 Nearby: {project.nearbyFacilities}</p>
                    )}
                    {project.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.amenities.map((a) => (
                          <span key={a} className="px-2 py-0.5 rounded-md bg-secondary text-xs font-body text-muted-foreground">{a}</span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-heading font-semibold flex items-center gap-1">
                          <Layers className="h-4 w-4" /> Phases ({project.phases.length})
                        </h4>
                        <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => { setPhaseProjectId(project.id); setNewPhaseDialog(true); }}>
                          <Plus className="h-3 w-3" /> Add Phase
                        </Button>
                      </div>
                      {project.phases.length === 0 && (
                        <p className="text-xs font-body text-muted-foreground py-2">No phases added yet. Add a phase to start managing plots.</p>
                      )}
                      <div className="space-y-2">
                        {project.phases.map((phase) => (
                          <div key={phase.id} className="p-3 rounded-lg border border-border bg-card">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="font-body font-medium text-sm">{phase.name}</span>
                                <Badge variant={phaseStatusVariant(phase.status)} className="ml-2 text-xs">{phase.status}</Badge>
                              </div>
                              <span className="text-xs font-body text-muted-foreground">{phase.plotCount} plots</span>
                            </div>
                            {phase.description && <p className="text-xs font-body text-muted-foreground mt-1">{phase.description}</p>}
                            <div className="flex gap-4 mt-2 text-xs font-body text-muted-foreground">
                              <span>Launch: {phase.launchDate || "TBD"}</span>
                              <span>Possession: {phase.possessionDate || "TBD"}</span>
                            </div>
                            {phase.amenities.length > 0 && (
                              <div className="flex gap-1 mt-2">
                                {phase.amenities.map(a => (
                                  <span key={a} className="px-1.5 py-0.5 rounded bg-secondary text-xs font-body text-muted-foreground">{a}</span>
                                ))}
                              </div>
                            )}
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
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-heading">Create New Project</DialogTitle>
            <DialogDescription className="font-body">Enter project details. You can add phases and plots after creation.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="font-body">Project Name *</Label>
              <Input value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="Green Valley Township" className="font-body" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label className="font-body">City *</Label>
                <Select value={np.city} onValueChange={(v) => setNp({ ...np, city: v })}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pune">Pune</SelectItem>
                    <SelectItem value="Mumbai">Mumbai</SelectItem>
                    <SelectItem value="Bangalore">Bangalore</SelectItem>
                    <SelectItem value="Chennai">Chennai</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-body">Area</Label>
                <Input value={np.area} onChange={(e) => setNp({ ...np, area: e.target.value })} placeholder="Hinjewadi" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Micro-area</Label>
                <Input value={np.microArea} onChange={(e) => setNp({ ...np, microArea: e.target.value })} placeholder="Phase 2" className="font-body" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-body">Description</Label>
              <Textarea value={np.description} onChange={(e) => setNp({ ...np, description: e.target.value })} placeholder="Premium plotted development..." rows={2} className="font-body" />
            </div>
            <div className="space-y-2">
              <Label className="font-body">Google Maps URL</Label>
              <Input value={np.googleMapsUrl} onChange={(e) => setNp({ ...np, googleMapsUrl: e.target.value })} placeholder="https://maps.google.com/..." className="font-body" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="font-body">Latitude</Label>
                <Input value={np.latitude} onChange={(e) => setNp({ ...np, latitude: e.target.value })} placeholder="18.5912" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Longitude</Label>
                <Input value={np.longitude} onChange={(e) => setNp({ ...np, longitude: e.target.value })} placeholder="73.7389" className="font-body" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-body">Distance from Landmark</Label>
              <Input value={np.distanceLandmark} onChange={(e) => setNp({ ...np, distanceLandmark: e.target.value })} placeholder="2 km from IT Park" className="font-body" />
            </div>
            <div className="space-y-2">
              <Label className="font-body">Nearby Schools / Hospitals</Label>
              <Input value={np.nearbyFacilities} onChange={(e) => setNp({ ...np, nearbyFacilities: e.target.value })} placeholder="DY Patil School, City Hospital" className="font-body" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewProjectDialog(false)}>Cancel</Button>
            <Button onClick={handleCreateProject}>Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Phase Dialog */}
      <Dialog open={newPhaseDialog} onOpenChange={setNewPhaseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Add Phase</DialogTitle>
            <DialogDescription className="font-body">Create a new phase for this project.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="font-body">Phase Name *</Label>
              <Input value={nph.name} onChange={(e) => setNph({ ...nph, name: e.target.value })} placeholder="Phase 3" className="font-body" />
            </div>
            <div className="space-y-2">
              <Label className="font-body">Description</Label>
              <Textarea value={nph.description} onChange={(e) => setNph({ ...nph, description: e.target.value })} placeholder="Premium corner plots..." rows={2} className="font-body" />
            </div>
            <div className="space-y-2">
              <Label className="font-body">Phase Status</Label>
              <Select value={nph.status} onValueChange={(v) => setNph({ ...nph, status: v as PhaseStatus })}>
                <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Upcoming">Upcoming</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Sold Out">Sold Out</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="font-body">Launch Date</Label>
                <Input type="date" value={nph.launchDate} onChange={(e) => setNph({ ...nph, launchDate: e.target.value })} className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Possession Date</Label>
                <Input type="date" value={nph.possessionDate} onChange={(e) => setNph({ ...nph, possessionDate: e.target.value })} className="font-body" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewPhaseDialog(false)}>Cancel</Button>
            <Button onClick={handleAddPhase}>Add Phase</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default BuilderProjects;
