import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Trash2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const initialSaved = [
  { plot: "A-12", project: "Green Meadows Phase II", location: "Hinjewadi, Pune", size: "1200 sqft", price: "₹24,00,000", score: 92, facing: "East" },
  { plot: "B-01", project: "Sunrise Heights", location: "Wagholi, Pune", size: "1800 sqft", price: "₹36,00,000", score: 78, facing: "South" },
];

const BuyerSaved = () => {
  const [saved, setSaved] = useState(initialSaved);
  const { toast } = useToast();

  const handleRemove = (plot: string, project: string) => {
    setSaved(saved.filter((s) => !(s.plot === plot && s.project === project)));
    toast({ title: "Plot Removed", description: `Plot ${plot} has been removed from your saved list.` });
  };

  const handleContact = (plot: string, project: string) => {
    toast({ title: "Contact Request Sent", description: `Your interest in Plot ${plot} (${project}) has been shared with the builder.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Saved Plots</h1>
          <p className="text-muted-foreground font-body text-sm">Your bookmarked plots</p>
        </div>
        {saved.length === 0 && (
          <p className="text-sm font-body text-muted-foreground text-center py-8">No saved plots yet. Browse matches to save plots.</p>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {saved.map((m) => (
            <Card key={m.plot + m.project} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-body font-semibold">Plot {m.plot}</p>
                    <p className="text-xs font-body text-muted-foreground">{m.project}</p>
                  </div>
                  <Badge variant="active">{m.score}% match</Badge>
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
                <div className="flex gap-2 mt-4">
                  <Button size="sm" className="flex-1" onClick={() => handleContact(m.plot, m.project)}>Contact Builder</Button>
                  <Button size="sm" variant="ghost" onClick={() => handleRemove(m.plot, m.project)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerSaved;
