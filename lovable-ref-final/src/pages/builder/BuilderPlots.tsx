import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Upload, Search, Filter, Edit2, Heart } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

type PlotAvailability = "Available" | "Sold" | "Blocked" | "On Hold";
type DimensionUnit = "Feet" | "Meter";

interface Plot {
  id: string;
  plotNumber: string;
  phaseId: string;
  phaseName: string;
  project: string;
  length: number;
  breadth: number;
  unit: DimensionUnit;
  areaSqft: number;
  areaSqm: number;
  price: number;
  facing: string;
  availability: PlotAvailability;
  lastUpdated: string;
  shortlistCount: number;
}

const calcArea = (l: number, b: number, unit: DimensionUnit) => {
  const sqft = unit === "Feet" ? l * b : l * b * 10.7639;
  const sqm = unit === "Meter" ? l * b : l * b * 0.0929;
  return { sqft: Math.round(sqft * 100) / 100, sqm: Math.round(sqm * 100) / 100 };
};

const initialPlots: Plot[] = [
  { id: "1", plotNumber: "A-01", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 40, breadth: 30, unit: "Feet", areaSqft: 1200, areaSqm: 111.48, price: 2400000, facing: "East", availability: "Available", lastUpdated: "2026-02-25", shortlistCount: 12 },
  { id: "2", plotNumber: "A-02", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 50, breadth: 30, unit: "Feet", areaSqft: 1500, areaSqm: 139.35, price: 3000000, facing: "North", availability: "Available", lastUpdated: "2026-02-25", shortlistCount: 8 },
  { id: "3", plotNumber: "A-03", phaseId: "p2", phaseName: "Phase 2", project: "Green Meadows Phase II", length: 40, breadth: 30, unit: "Feet", areaSqft: 1200, areaSqm: 111.48, price: 2200000, facing: "West", availability: "Sold", lastUpdated: "2026-02-20", shortlistCount: 5 },
  { id: "4", plotNumber: "B-01", phaseId: "p3", phaseName: "Phase 1", project: "Sunrise Heights", length: 60, breadth: 30, unit: "Feet", areaSqft: 1800, areaSqm: 167.23, price: 3600000, facing: "South", availability: "Available", lastUpdated: "2026-02-24", shortlistCount: 15 },
  { id: "5", plotNumber: "B-02", phaseId: "p3", phaseName: "Phase 1", project: "Sunrise Heights", length: 50, breadth: 40, unit: "Feet", areaSqft: 2000, areaSqm: 185.81, price: 4200000, facing: "East", availability: "Blocked", lastUpdated: "2026-02-22", shortlistCount: 3 },
  { id: "6", plotNumber: "B-03", phaseId: "p3", phaseName: "Phase 1", project: "Sunrise Heights", length: 50, breadth: 30, unit: "Feet", areaSqft: 1500, areaSqm: 139.35, price: 3100000, facing: "North", availability: "On Hold", lastUpdated: "2026-02-23", shortlistCount: 6 },
];

const availabilityVariant = (a: PlotAvailability) => {
  switch (a) {
    case "Available": return "active" as const;
    case "Sold": return "secondary" as const;
    case "Blocked": return "destructive" as const;
    case "On Hold": return "pending" as const;
  }
};

const formatPrice = (p: number) => `₹${(p / 100000).toFixed(2)}L`;

const BuilderPlots = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [plots, setPlots] = useState(initialPlots);
  const { toast } = useToast();
  const csvInputRef = useRef<HTMLInputElement>(null);

  // Add plot dialog
  const [addDialog, setAddDialog] = useState(false);
  const [np, setNp] = useState({ plotNumber: "", phaseName: "Phase 2", project: "Green Meadows Phase II", length: "", breadth: "", unit: "Feet" as DimensionUnit, price: "", facing: "East" });

  // Edit plot dialog
  const [editDialog, setEditDialog] = useState(false);
  const [editPlot, setEditPlot] = useState<Plot | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editLength, setEditLength] = useState("");
  const [editBreadth, setEditBreadth] = useState("");
  const [editAvailability, setEditAvailability] = useState<PlotAvailability>("Available");

  const filtered = plots.filter((p) => {
    const matchSearch = p.plotNumber.toLowerCase().includes(search.toLowerCase()) || p.project.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.availability === filter;
    return matchSearch && matchFilter;
  });

  const handleAddPlot = () => {
    const l = parseFloat(np.length);
    const b = parseFloat(np.breadth);
    const price = parseFloat(np.price);
    if (!np.plotNumber.trim() || isNaN(l) || isNaN(b) || isNaN(price)) {
      toast({ title: "Missing Fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    // Check uniqueness within phase
    if (plots.some(p => p.plotNumber === np.plotNumber && p.phaseName === np.phaseName && p.project === np.project)) {
      toast({ title: "Duplicate Plot", description: `Plot ${np.plotNumber} already exists in ${np.phaseName}.`, variant: "destructive" });
      return;
    }
    const { sqft, sqm } = calcArea(l, b, np.unit);
    const newPlot: Plot = {
      id: crypto.randomUUID(), plotNumber: np.plotNumber, phaseId: "new", phaseName: np.phaseName,
      project: np.project, length: l, breadth: b, unit: np.unit, areaSqft: sqft, areaSqm: sqm,
      price, facing: np.facing, availability: "Available",
      lastUpdated: new Date().toISOString().split("T")[0], shortlistCount: 0,
    };
    setPlots([newPlot, ...plots]);
    setAddDialog(false);
    setNp({ plotNumber: "", phaseName: "Phase 2", project: "Green Meadows Phase II", length: "", breadth: "", unit: "Feet", price: "", facing: "East" });
    toast({ title: "Plot Added", description: `Plot ${np.plotNumber} (${sqft} sq.ft) added successfully.` });
  };

  const openEditDialog = (plot: Plot) => {
    setEditPlot(plot);
    setEditPrice(String(plot.price));
    setEditLength(String(plot.length));
    setEditBreadth(String(plot.breadth));
    setEditAvailability(plot.availability);
    setEditDialog(true);
  };

  const handleEditPlot = () => {
    if (!editPlot) return;
    const l = parseFloat(editLength);
    const b = parseFloat(editBreadth);
    const price = parseFloat(editPrice);
    if (isNaN(l) || isNaN(b) || isNaN(price)) {
      toast({ title: "Invalid Input", description: "Please enter valid numbers.", variant: "destructive" });
      return;
    }
    const { sqft, sqm } = calcArea(l, b, editPlot.unit);
    setPlots(plots.map(p => p.id === editPlot.id ? {
      ...p, length: l, breadth: b, areaSqft: sqft, areaSqm: sqm, price,
      availability: editAvailability, lastUpdated: new Date().toISOString().split("T")[0],
    } : p));
    setEditDialog(false);
    toast({ title: "Plot Updated", description: `Plot ${editPlot.plotNumber} has been updated.` });
  };

  const handleCSVUpload = () => csvInputRef.current?.click();
  const handleCSVFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      toast({ title: "CSV Uploaded", description: `"${file.name}" is being processed. Plots will appear shortly.` });
      e.target.value = "";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold">Plot Inventory</h1>
            <p className="text-muted-foreground font-body text-sm">Manage individual plot listings with dimensions</p>
          </div>
          <div className="flex gap-2">
            <input ref={csvInputRef} type="file" accept=".csv" className="hidden" onChange={handleCSVFile} />
            <Button variant="outline" className="gap-2" onClick={handleCSVUpload}><Upload className="h-4 w-4" /> CSV Upload</Button>
            <Button className="gap-2" onClick={() => setAddDialog(true)}><Plus className="h-4 w-4" /> Add Plot</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: "Total", value: plots.length },
            { label: "Available", value: plots.filter(p => p.availability === "Available").length },
            { label: "Sold", value: plots.filter(p => p.availability === "Sold").length },
            { label: "Blocked", value: plots.filter(p => p.availability === "Blocked").length },
            { label: "On Hold", value: plots.filter(p => p.availability === "On Hold").length },
          ].map(s => (
            <Card key={s.label} className="stat-card !p-4">
              <p className="text-xs font-body text-muted-foreground">{s.label}</p>
              <p className="text-xl font-heading font-bold">{s.value}</p>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="pt-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search plots..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 font-body" />
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full sm:w-48 font-body">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Sold">Sold</SelectItem>
                  <SelectItem value="Blocked">Blocked</SelectItem>
                  <SelectItem value="On Hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-body">Plot #</TableHead>
                    <TableHead className="font-body">Phase</TableHead>
                    <TableHead className="font-body">Project</TableHead>
                    <TableHead className="font-body">L × B</TableHead>
                    <TableHead className="font-body">Area (sq.ft)</TableHead>
                    <TableHead className="font-body">Area (sq.m)</TableHead>
                    <TableHead className="font-body">Price</TableHead>
                    <TableHead className="font-body">Facing</TableHead>
                    <TableHead className="font-body">Status</TableHead>
                    <TableHead className="font-body"><Heart className="h-3.5 w-3.5 inline" /></TableHead>
                    <TableHead className="font-body">Updated</TableHead>
                    <TableHead className="font-body">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((plot) => (
                    <TableRow key={plot.id}>
                      <TableCell className="font-body font-medium">{plot.plotNumber}</TableCell>
                      <TableCell className="font-body text-xs text-muted-foreground">{plot.phaseName}</TableCell>
                      <TableCell className="font-body text-sm">{plot.project}</TableCell>
                      <TableCell className="font-body text-sm">{plot.length} × {plot.breadth} {plot.unit === "Feet" ? "ft" : "m"}</TableCell>
                      <TableCell className="font-body text-sm">{plot.areaSqft.toLocaleString()}</TableCell>
                      <TableCell className="font-body text-sm text-muted-foreground">{plot.areaSqm.toLocaleString()}</TableCell>
                      <TableCell className="font-body font-semibold">{formatPrice(plot.price)}</TableCell>
                      <TableCell className="font-body text-sm">{plot.facing}</TableCell>
                      <TableCell><Badge variant={availabilityVariant(plot.availability)}>{plot.availability}</Badge></TableCell>
                      <TableCell className="font-body text-sm text-muted-foreground">{plot.shortlistCount}</TableCell>
                      <TableCell className="font-body text-xs text-muted-foreground">{plot.lastUpdated}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => openEditDialog(plot)}>
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Plot Dialog */}
      <Dialog open={addDialog} onOpenChange={setAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Add New Plot</DialogTitle>
            <DialogDescription className="font-body">Enter plot details with dimensions.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="font-body">Plot Number *</Label>
                <Input value={np.plotNumber} onChange={(e) => setNp({ ...np, plotNumber: e.target.value })} placeholder="C-01" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Phase</Label>
                <Select value={np.phaseName} onValueChange={(v) => setNp({ ...np, phaseName: v })}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Phase 1">Phase 1</SelectItem>
                    <SelectItem value="Phase 2">Phase 2</SelectItem>
                    <SelectItem value="Phase 3">Phase 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label className="font-body">Length *</Label>
                <Input type="number" value={np.length} onChange={(e) => setNp({ ...np, length: e.target.value })} placeholder="40" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Breadth *</Label>
                <Input type="number" value={np.breadth} onChange={(e) => setNp({ ...np, breadth: e.target.value })} placeholder="30" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Unit</Label>
                <Select value={np.unit} onValueChange={(v) => setNp({ ...np, unit: v as DimensionUnit })}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Feet">Feet</SelectItem>
                    <SelectItem value="Meter">Meter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {np.length && np.breadth && (
              <div className="p-3 rounded-lg bg-emerald-light border border-border">
                <p className="text-sm font-body">
                  <strong>Area:</strong> {calcArea(parseFloat(np.length) || 0, parseFloat(np.breadth) || 0, np.unit).sqft.toLocaleString()} sq.ft
                  {" · "}{calcArea(parseFloat(np.length) || 0, parseFloat(np.breadth) || 0, np.unit).sqm.toLocaleString()} sq.m
                </p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="font-body">Price (₹) *</Label>
                <Input type="number" value={np.price} onChange={(e) => setNp({ ...np, price: e.target.value })} placeholder="2400000" className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Facing</Label>
                <Select value={np.facing} onValueChange={(v) => setNp({ ...np, facing: v })}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="East">East</SelectItem>
                    <SelectItem value="West">West</SelectItem>
                    <SelectItem value="North">North</SelectItem>
                    <SelectItem value="South">South</SelectItem>
                    <SelectItem value="North-East">North-East</SelectItem>
                    <SelectItem value="North-West">North-West</SelectItem>
                    <SelectItem value="South-East">South-East</SelectItem>
                    <SelectItem value="South-West">South-West</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialog(false)}>Cancel</Button>
            <Button onClick={handleAddPlot}>Add Plot</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Plot Dialog */}
      <Dialog open={editDialog} onOpenChange={setEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Edit Plot {editPlot?.plotNumber}</DialogTitle>
            <DialogDescription className="font-body">Update price, dimensions, or availability.</DialogDescription>
          </DialogHeader>
          {editPlot && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="font-body">Length ({editPlot.unit === "Feet" ? "ft" : "m"})</Label>
                  <Input type="number" value={editLength} onChange={(e) => setEditLength(e.target.value)} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Breadth ({editPlot.unit === "Feet" ? "ft" : "m"})</Label>
                  <Input type="number" value={editBreadth} onChange={(e) => setEditBreadth(e.target.value)} className="font-body" />
                </div>
              </div>
              {editLength && editBreadth && (
                <div className="p-3 rounded-lg bg-emerald-light border border-border">
                  <p className="text-sm font-body">
                    <strong>Area:</strong> {calcArea(parseFloat(editLength) || 0, parseFloat(editBreadth) || 0, editPlot.unit).sqft.toLocaleString()} sq.ft
                    {" · "}{calcArea(parseFloat(editLength) || 0, parseFloat(editBreadth) || 0, editPlot.unit).sqm.toLocaleString()} sq.m
                  </p>
                </div>
              )}
              <div className="space-y-2">
                <Label className="font-body">Price (₹)</Label>
                <Input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} className="font-body" />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Availability</Label>
                <Select value={editAvailability} onValueChange={(v) => setEditAvailability(v as PlotAvailability)}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Sold">Sold</SelectItem>
                    <SelectItem value="Blocked">Blocked</SelectItem>
                    <SelectItem value="On Hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="p-3 rounded-lg bg-secondary border border-border">
                <p className="text-xs font-body text-muted-foreground">
                  <Heart className="h-3 w-3 inline mr-1" /> Shortlist Count: <strong>{editPlot.shortlistCount}</strong> (read-only)
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialog(false)}>Cancel</Button>
            <Button onClick={handleEditPlot}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default BuilderPlots;
