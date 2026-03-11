import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Grid3X3, Heart, Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const BuyerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [savedPlots, setSavedPlots] = useState<string[]>([]);

  const topMatches = [
    { plot: "A-12", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1200 sqft", price: "₹24,00,000", score: 92, facing: "East" },
    { plot: "B-05", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1500 sqft", price: "₹30,00,000", score: 85, facing: "North" },
    { plot: "B-01", project: "Sunrise Heights", location: "Wagholi, Pune", size: "1800 sqft", price: "₹36,00,000", score: 78, facing: "South" },
  ];

  const handleContact = (plot: string, project: string) => {
    toast({ title: "Contact Request Sent", description: `Your interest in Plot ${plot} (${project}) has been shared with the builder.` });
  };

  const handleSave = (plotKey: string) => {
    if (savedPlots.includes(plotKey)) {
      setSavedPlots(savedPlots.filter((p) => p !== plotKey));
      toast({ title: "Removed from Saved", description: "Plot has been removed from your saved list." });
    } else {
      setSavedPlots([...savedPlots, plotKey]);
      toast({ title: "Plot Saved", description: "Plot has been added to your saved list." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold">Welcome, {user?.name}</h1>
            <p className="text-muted-foreground font-body text-sm">Your plot-finding journey starts here</p>
          </div>
          <Button className="gap-2" onClick={() => navigate("/buyer/requirements")}>
            <Plus className="h-4 w-4" /> New Requirement
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Requirements", value: "2", icon: MapPin },
            { label: "Matched Plots", value: "14", icon: Grid3X3 },
            { label: "Saved Plots", value: "5", icon: Heart },
            { label: "New Notifications", value: "3", icon: Bell },
          ].map((s) => (
            <Card key={s.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-body text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
                </div>
                <s.icon className="h-5 w-5 text-primary" />
              </div>
            </Card>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-heading font-bold mb-4">Your Top Matches</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topMatches.map((match) => {
              const key = match.plot + match.project;
              return (
                <Card key={key} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-body font-semibold">Plot {match.plot}</p>
                        <p className="text-xs font-body text-muted-foreground">{match.project}</p>
                      </div>
                      <Badge variant="active">{match.score}% match</Badge>
                    </div>
                    <div className="space-y-2 text-sm font-body">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" /> {match.location}
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{match.size} · {match.facing}</span>
                        <span className="font-heading font-bold text-primary">{match.price}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1" onClick={() => handleContact(match.plot, match.project)}>Contact Builder</Button>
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
      </div>
    </DashboardLayout>
  );
};

export default BuyerDashboard;
