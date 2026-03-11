import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Heart, Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const LOCATION_OPTIONS = ["All Locations", "Hinjewadi, Pune", "Wagholi, Pune", "Kharadi, Pune", "Baner, Pune", "Wakad, Pune", "Hadapsar, Pune"];
const FACING_OPTIONS = ["Any", "East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];
const AMENITY_OPTIONS = ["Club House", "Garden", "Park", "Security", "Swimming Pool", "Gym", "Playground", "Temple", "Parking", "CCTV"];
const AVAILABILITY_OPTIONS = ["All", "Available", "On Hold"];
const SORT_OPTIONS = [
  { value: "best_match", label: "Best Match" },
  { value: "price_low", label: "Price: Low → High" },
  { value: "price_high", label: "Price: High → Low" },
  { value: "newest", label: "Newest First" },
];

const allPlots = [
  { id: "1", plot: "A-12", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1200 sqft", price: 2400000, priceLabel: "₹24,00,000", score: 92, facing: "East", amenities: ["Club House", "Garden"], availability: "Available", addedDate: "2026-02-20" },
  { id: "2", plot: "A-02", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1500 sqft", price: 3000000, priceLabel: "₹30,00,000", score: 85, facing: "North", amenities: ["Club House", "Swimming Pool"], availability: "Available", addedDate: "2026-02-18" },
  { id: "3", plot: "B-01", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1800 sqft", price: 3600000, priceLabel: "₹36,00,000", score: 78, facing: "South", amenities: ["Park", "Security"], availability: "Available", addedDate: "2026-02-15" },
  { id: "4", plot: "C-15", project: "Palm City Phase III", builder: "Prime Realtors", location: "Baner, Pune", size: "1200 sqft", price: 2800000, priceLabel: "₹28,00,000", score: 72, facing: "East", amenities: ["Garden", "Gym"], availability: "Available", addedDate: "2026-02-22" },
  { id: "5", plot: "B-04", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1500 sqft", price: 3100000, priceLabel: "₹31,00,000", score: 68, facing: "North", amenities: ["Park", "Parking"], availability: "On Hold", addedDate: "2026-02-10" },
  { id: "6", plot: "D-08", project: "Lake View Residency", builder: "Metro Developers", location: "Kharadi, Pune", size: "2000 sqft", price: 4500000, priceLabel: "₹45,00,000", score: 88, facing: "West", amenities: ["Swimming Pool", "Gym", "CCTV"], availability: "Available", addedDate: "2026-02-25" },
  { id: "7", plot: "A-05", project: "Heritage Greens", builder: "Heritage Builders", location: "Hadapsar, Pune", size: "1000 sqft", price: 1800000, priceLabel: "₹18,00,000", score: 62, facing: "South-East", amenities: ["Garden", "Temple"], availability: "Available", addedDate: "2026-02-12" },
];

const BuyerSearch = () => {
  const { toast } = useToast();
  const [savedPlots, setSavedPlots] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState({
    location: "All Locations",
    budgetMin: "",
    budgetMax: "",
    sizeMin: "",
    sizeMax: "",
    facing: "Any",
    amenities: [] as string[],
    availability: "All",
  });
  const [sort, setSort] = useState("best_match");

  const toggleAmenity = (a: string) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(a) ? prev.amenities.filter((x) => x !== a) : [...prev.amenities, a],
    }));
  };

  const filtered = allPlots
    .filter((p) => {
      if (filters.location !== "All Locations" && p.location !== filters.location) return false;
      if (filters.budgetMin && p.price < Number(filters.budgetMin) * 100000) return false;
      if (filters.budgetMax && p.price > Number(filters.budgetMax) * 100000) return false;
      if (filters.sizeMin && parseInt(p.size) < Number(filters.sizeMin)) return false;
      if (filters.sizeMax && parseInt(p.size) > Number(filters.sizeMax)) return false;
      if (filters.facing !== "Any" && p.facing !== filters.facing) return false;
      if (filters.amenities.length > 0 && !filters.amenities.some((a) => p.amenities.includes(a))) return false;
      if (filters.availability !== "All" && p.availability !== filters.availability) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sort) {
        case "price_low": return a.price - b.price;
        case "price_high": return b.price - a.price;
        case "newest": return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
        default: return b.score - a.score;
      }
    });

  const handleSave = (id: string) => {
    if (savedPlots.includes(id)) {
      setSavedPlots(savedPlots.filter((p) => p !== id));
      toast({ title: "Removed from Watchlist" });
    } else {
      setSavedPlots([...savedPlots, id]);
      toast({ title: "Added to Watchlist", description: "Plot added to your shortlist." });
    }
  };

  const handleContact = (plot: string, project: string) => {
    toast({ title: "Contact Request Sent", description: `Your interest in Plot ${plot} (${project}) has been shared with the builder.` });
  };

  const clearFilters = () => {
    setFilters({ location: "All Locations", budgetMin: "", budgetMax: "", sizeMin: "", sizeMax: "", facing: "Any", amenities: [], availability: "All" });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">Search Plots</h1>
            <p className="text-muted-foreground font-body text-sm">Find plots matching your criteria</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="h-4 w-4" /> {showFilters ? "Hide" : "Show"} Filters
            </Button>
          </div>
        </div>

        {showFilters && (
          <Card>
            <CardContent className="pt-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Location</Label>
                  <Select value={filters.location} onValueChange={(v) => setFilters({ ...filters, location: v })}>
                    <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                    <SelectContent>{LOCATION_OPTIONS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Budget Min (₹ Lakhs)</Label>
                  <Input type="number" placeholder="e.g. 15" value={filters.budgetMin} onChange={(e) => setFilters({ ...filters, budgetMin: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Budget Max (₹ Lakhs)</Label>
                  <Input type="number" placeholder="e.g. 50" value={filters.budgetMax} onChange={(e) => setFilters({ ...filters, budgetMax: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Facing</Label>
                  <Select value={filters.facing} onValueChange={(v) => setFilters({ ...filters, facing: v })}>
                    <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                    <SelectContent>{FACING_OPTIONS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Size Min (sqft)</Label>
                  <Input type="number" placeholder="e.g. 800" value={filters.sizeMin} onChange={(e) => setFilters({ ...filters, sizeMin: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Size Max (sqft)</Label>
                  <Input type="number" placeholder="e.g. 2000" value={filters.sizeMax} onChange={(e) => setFilters({ ...filters, sizeMax: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-body text-xs">Availability</Label>
                  <Select value={filters.availability} onValueChange={(v) => setFilters({ ...filters, availability: v })}>
                    <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                    <SelectContent>{AVAILABILITY_OPTIONS.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button variant="ghost" size="sm" onClick={clearFilters}>Clear All</Button>
                </div>
              </div>
              <div className="mt-4">
                <Label className="font-body text-xs mb-2 block">Amenities</Label>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_OPTIONS.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => toggleAmenity(a)}
                      className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${filters.amenities.includes(a) ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-input hover:border-primary/50"}`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sort & Results count */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-body text-muted-foreground">{filtered.length} plots found</p>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-48 font-body">
              <ArrowUpDown className="h-3.5 w-3.5 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>{SORT_OPTIONS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <Card key={p.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-body font-semibold">Plot {p.plot}</p>
                    <p className="text-xs font-body text-muted-foreground">{p.project}</p>
                    <p className="text-xs font-body text-muted-foreground">{p.builder}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant={p.score >= 80 ? "active" : p.score >= 60 ? "pending" : "secondary"}>{p.score}% match</Badge>
                    <Badge variant={p.availability === "Available" ? "success" : "warning"} className="text-[10px]">{p.availability}</Badge>
                  </div>
                </div>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {p.location}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{p.size} · {p.facing}</span>
                    <span className="font-heading font-bold text-primary">{p.priceLabel}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {p.amenities.map((a) => (
                    <span key={a} className="px-2 py-0.5 rounded-md bg-secondary text-xs font-body text-muted-foreground">{a}</span>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" className="flex-1" onClick={() => handleContact(p.plot, p.project)}>Contact Builder</Button>
                  <Button size="sm" variant={savedPlots.includes(p.id) ? "default" : "outline"} onClick={() => handleSave(p.id)}>
                    <Heart className={`h-4 w-4 ${savedPlots.includes(p.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="font-body text-muted-foreground">No plots match your filters. Try adjusting your criteria.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BuyerSearch;
