import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Heart } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const matches = [
  { plot: "A-12", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1200 sqft", price: "₹24,00,000", score: 92, facing: "East", amenities: ["Club House", "Garden"] },
  { plot: "A-02", project: "Green Meadows Phase II", builder: "Skyline Developers", location: "Hinjewadi, Pune", size: "1500 sqft", price: "₹30,00,000", score: 85, facing: "North", amenities: ["Club House", "Swimming Pool"] },
  { plot: "B-01", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1800 sqft", price: "₹36,00,000", score: 78, facing: "South", amenities: ["Park", "Security"] },
  { plot: "C-15", project: "Palm City Phase III", builder: "Prime Realtors", location: "Baner, Pune", size: "1200 sqft", price: "₹28,00,000", score: 72, facing: "East", amenities: ["Garden", "Jogging Track"] },
  { plot: "B-04", project: "Sunrise Heights", builder: "Skyline Developers", location: "Wagholi, Pune", size: "1500 sqft", price: "₹31,00,000", score: 68, facing: "North", amenities: ["Park", "Water Supply"] },
];

const BuyerMatches = () => {
  const { toast } = useToast();
  const [savedPlots, setSavedPlots] = useState<string[]>([]);

  const handleContact = (plot: string, project: string) => {
    toast({ title: "Contact Request Sent", description: `Your interest in Plot ${plot} (${project}) has been shared with the builder.` });
  };

  const handleSave = (plotKey: string) => {
    if (savedPlots.includes(plotKey)) {
      setSavedPlots(savedPlots.filter((p) => p !== plotKey));
      toast({ title: "Removed from Saved", description: "Plot removed from your saved list." });
    } else {
      setSavedPlots([...savedPlots, plotKey]);
      toast({ title: "Plot Saved", description: "Plot added to your saved list." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Your Matches</h1>
          <p className="text-muted-foreground font-body text-sm">Plots matched to your requirements, ranked by score</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {matches.map((m) => {
            const key = m.plot + m.project;
            return (
              <Card key={key} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-body font-semibold">Plot {m.plot}</p>
                      <p className="text-xs font-body text-muted-foreground">{m.project}</p>
                      <p className="text-xs font-body text-muted-foreground">{m.builder}</p>
                    </div>
                    <Badge variant={m.score >= 80 ? "active" : m.score >= 60 ? "pending" : "secondary"}>{m.score}% match</Badge>
                  </div>
                  <div className="space-y-2 text-sm font-body">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {m.location}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{m.size} · {m.facing}</span>
                      <span className="font-heading font-bold text-primary">{m.price}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {m.amenities.map((a) => (
                      <span key={a} className="px-2 py-0.5 rounded-md bg-secondary text-xs font-body text-muted-foreground">{a}</span>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1" onClick={() => handleContact(m.plot, m.project)}>Contact Builder</Button>
                    <Button size="sm" variant={savedPlots.includes(key) ? "default" : "outline"} onClick={() => handleSave(key)}>
                      <Heart className={`h-4 w-4 ${savedPlots.includes(key) ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerMatches;
