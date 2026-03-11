import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, X } from "lucide-react";
import { useState } from "react";

const initialAmenities = ["Club House", "Swimming Pool", "Garden", "Park", "Security", "Water Supply", "Gymnasium", "Children's Play Area", "Jogging Track", "Temple"];

const initialLocations = [
  { city: "Pune", areas: [{ name: "Hinjewadi", microAreas: ["Phase 1", "Phase 2", "Phase 3"] }, { name: "Wagholi", microAreas: ["Central", "East"] }, { name: "Kharadi", microAreas: ["EON IT Park", "Zensar"] }] },
  { city: "Mumbai", areas: [{ name: "Andheri", microAreas: ["East", "West"] }, { name: "Thane", microAreas: ["Ghodbunder Road", "Pokhran Road"] }] },
  { city: "Bangalore", areas: [{ name: "Whitefield", microAreas: ["ITPL", "Brookefield"] }] },
];

const AdminMasters = () => {
  const [amenities, setAmenities] = useState(initialAmenities);
  const [newAmenity, setNewAmenity] = useState("");

  const addAmenity = () => {
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      setAmenities([...amenities, newAmenity.trim()]);
      setNewAmenity("");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Master Data</h1>
          <p className="text-muted-foreground font-body text-sm">Manage amenities and location hierarchy</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Amenities */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg">Amenities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input value={newAmenity} onChange={(e) => setNewAmenity(e.target.value)} placeholder="New amenity..." className="font-body" onKeyDown={(e) => e.key === "Enter" && addAmenity()} />
                <Button size="sm" onClick={addAmenity}><Plus className="h-4 w-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {amenities.map((a) => (
                  <Badge key={a} variant="secondary" className="gap-1 cursor-pointer">
                    {a}
                    <X className="h-3 w-3" onClick={() => setAmenities(amenities.filter((x) => x !== a))} />
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Location Hierarchy */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg">Location Hierarchy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {initialLocations.map((loc) => (
                  <div key={loc.city}>
                    <p className="font-body font-semibold text-sm mb-2">{loc.city}</p>
                    <div className="ml-4 space-y-2">
                      {loc.areas.map((area) => (
                        <div key={area.name}>
                          <p className="font-body text-sm text-muted-foreground">{area.name}</p>
                          <div className="ml-4 flex flex-wrap gap-1 mt-1">
                            {area.microAreas.map((ma) => (
                              <Badge key={ma} variant="outline" className="text-xs">{ma}</Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminMasters;
