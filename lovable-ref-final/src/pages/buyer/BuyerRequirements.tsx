import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, MapPin, Pencil, X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

interface Requirement {
  id: string;
  location: string;
  budgetMin: string;
  budgetMax: string;
  sizeMin: string;
  sizeMax: string;
  facing: string;
  amenities: string[];
  timeline: string;
  fundingType: string;
  status: string;
  matches: number;
}

const AMENITY_OPTIONS = ["Club House", "Garden", "Park", "Security", "Swimming Pool", "Gym", "Playground", "Temple", "Parking", "CCTV"];
const FACING_OPTIONS = ["Any", "East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];
const TIMELINE_OPTIONS = ["Immediate", "1 month", "3 months", "6 months", "1 year", "No Rush"];
const FUNDING_OPTIONS = ["Self-funded", "Bank Loan", "Mixed", "Other"];
const LOCATION_OPTIONS = ["Hinjewadi, Pune", "Wagholi, Pune", "Kharadi, Pune", "Baner, Pune", "Wakad, Pune", "Hadapsar, Pune", "Undri, Pune", "Kothrud, Pune"];

const STATUS_OPTIONS = ["Active", "Paused", "Closed", "Expired"];

const emptyForm: Omit<Requirement, "id" | "matches"> = {
  location: "",
  budgetMin: "",
  budgetMax: "",
  sizeMin: "",
  sizeMax: "",
  facing: "Any",
  amenities: [],
  timeline: "3 months",
  fundingType: "Self-funded",
  status: "Active",
};

const initialRequirements: Requirement[] = [
  { id: "1", location: "Hinjewadi, Pune", budgetMin: "20", budgetMax: "35", sizeMin: "1000", sizeMax: "1500", facing: "East", amenities: ["Club House", "Garden"], timeline: "3 months", fundingType: "Bank Loan", status: "Active", matches: 8 },
  { id: "2", location: "Wagholi, Pune", budgetMin: "15", budgetMax: "25", sizeMin: "800", sizeMax: "1200", facing: "Any", amenities: ["Park", "Security"], timeline: "6 months", fundingType: "Self-funded", status: "Paused", matches: 4 },
];

const BuyerRequirements = () => {
  const [requirements, setRequirements] = useState(initialRequirements);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const { toast } = useToast();
  const navigate = useNavigate();

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (req: Requirement) => {
    setEditingId(req.id);
    setForm({
      location: req.location,
      budgetMin: req.budgetMin,
      budgetMax: req.budgetMax,
      sizeMin: req.sizeMin,
      sizeMax: req.sizeMax,
      facing: req.facing,
      amenities: req.amenities,
      timeline: req.timeline,
      fundingType: req.fundingType,
      status: req.status,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.location || !form.budgetMin || !form.budgetMax) {
      toast({ title: "Missing Fields", description: "Location and Budget are mandatory.", variant: "destructive" });
      return;
    }
    if (editingId) {
      setRequirements(prev => prev.map(r => r.id === editingId ? { ...r, ...form } : r));
      toast({ title: "Requirement Updated", description: "Your requirement has been saved." });
    } else {
      const newReq: Requirement = { ...form, id: crypto.randomUUID(), matches: 0 };
      setRequirements(prev => [newReq, ...prev]);
      toast({ title: "Requirement Created", description: "Your new requirement is now active." });
    }
    setDialogOpen(false);
  };

  const toggleAmenity = (a: string) => {
    setForm(prev => ({
      ...prev,
      amenities: prev.amenities.includes(a) ? prev.amenities.filter(x => x !== a) : [...prev.amenities, a],
    }));
  };

  const handleTogglePause = (id: string) => {
    setRequirements(prev => prev.map(r => {
      if (r.id === id) {
        const newStatus = r.status === "Active" ? "Paused" : "Active";
        toast({ title: `Requirement ${newStatus}` });
        return { ...r, status: newStatus };
      }
      return r;
    }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">My Requirements</h1>
            <p className="text-muted-foreground font-body text-sm">Manage your plot search criteria</p>
          </div>
          <Button className="gap-2" onClick={openNew}><Plus className="h-4 w-4" /> New Requirement</Button>
        </div>

        <div className="grid gap-4">
          {requirements.map((req) => (
            <Card key={req.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-body font-semibold">{req.location}</span>
                      <Badge variant={req.status === "Active" ? "default" : req.status === "Paused" ? "warning" : req.status === "Expired" ? "destructive" : "secondary"}>{req.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm font-body">
                      <div>
                        <p className="text-muted-foreground text-xs">Budget Range</p>
                        <p className="font-semibold">₹{req.budgetMin}L – ₹{req.budgetMax}L</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Size</p>
                        <p className="font-semibold">{req.sizeMin && req.sizeMax ? `${req.sizeMin}–${req.sizeMax} sqft` : "Any"}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Facing</p>
                        <p className="font-semibold">{req.facing}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Timeline</p>
                        <p className="font-semibold">{req.timeline}</p>
                      </div>
                    </div>
                    {req.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {req.amenities.map((a) => (
                          <span key={a} className="px-2 py-0.5 rounded-md bg-secondary text-xs font-body text-muted-foreground">{a}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-center px-4 py-3 rounded-lg bg-secondary min-w-[80px]">
                    <p className="text-2xl font-heading font-bold text-primary">{req.matches}</p>
                    <p className="text-xs font-body text-muted-foreground">Matches</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="gap-1" onClick={() => openEdit(req)}><Pencil className="h-3 w-3" /> Edit</Button>
                  <Button size="sm" onClick={() => navigate("/buyer/matches")}>View Matches</Button>
                  {req.status !== "Closed" && req.status !== "Expired" && (
                    <Button size="sm" variant="ghost" onClick={() => handleTogglePause(req.id)}>
                      {req.status === "Active" ? "Pause" : "Resume"}
                    </Button>
                  )}
                  {req.status === "Active" && (
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => {
                      setRequirements(prev => prev.map(r => r.id === req.id ? { ...r, status: "Closed" } : r));
                      toast({ title: "Requirement Closed" });
                    }}>Close</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Requirement" : "New Requirement"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-2">
            {/* Location */}
            <div className="space-y-1.5">
              <Label>Location <span className="text-destructive">*</span></Label>
              <Select value={form.location} onValueChange={v => setForm(p => ({ ...p, location: v }))}>
                <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                <SelectContent>
                  {LOCATION_OPTIONS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Min Budget (₹ Lakhs) <span className="text-destructive">*</span></Label>
                <Input type="number" placeholder="e.g. 15" value={form.budgetMin} onChange={e => setForm(p => ({ ...p, budgetMin: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Max Budget (₹ Lakhs) <span className="text-destructive">*</span></Label>
                <Input type="number" placeholder="e.g. 35" value={form.budgetMax} onChange={e => setForm(p => ({ ...p, budgetMax: e.target.value }))} />
              </div>
            </div>

            {/* Size */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Min Size (sqft)</Label>
                <Input type="number" placeholder="e.g. 800" value={form.sizeMin} onChange={e => setForm(p => ({ ...p, sizeMin: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Max Size (sqft)</Label>
                <Input type="number" placeholder="e.g. 1500" value={form.sizeMax} onChange={e => setForm(p => ({ ...p, sizeMax: e.target.value }))} />
              </div>
            </div>

            {/* Facing */}
            <div className="space-y-1.5">
              <Label>Facing Preference</Label>
              <Select value={form.facing} onValueChange={v => setForm(p => ({ ...p, facing: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {FACING_OPTIONS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Amenities */}
            <div className="space-y-1.5">
              <Label>Amenities</Label>
              <div className="flex flex-wrap gap-2">
                {AMENITY_OPTIONS.map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAmenity(a)}
                    className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${form.amenities.includes(a) ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-input hover:border-primary/50"}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-1.5">
              <Label>Purchase Timeline</Label>
              <Select value={form.timeline} onValueChange={v => setForm(p => ({ ...p, timeline: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Funding */}
            <div className="space-y-1.5">
              <Label>Funding Type</Label>
              <Select value={form.fundingType} onValueChange={v => setForm(p => ({ ...p, fundingType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {FUNDING_OPTIONS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingId ? "Save Changes" : "Create Requirement"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default BuyerRequirements;
