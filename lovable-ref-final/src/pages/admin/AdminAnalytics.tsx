import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, FolderKanban, Grid3X3, Users, TrendingUp, MapPin } from "lucide-react";

const cityStats = [
  { city: "Pune", builders: 84, projects: 38, plots: 2100, leads: 890 },
  { city: "Mumbai", builders: 62, projects: 25, plots: 1500, leads: 520 },
  { city: "Bangalore", builders: 45, projects: 18, plots: 1100, leads: 310 },
  { city: "Chennai", builders: 23, projects: 8, plots: 504, leads: 127 },
];

const AdminAnalytics = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Analytics</h1>
          <p className="text-muted-foreground font-body text-sm">Platform-wide analytics and insights</p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Builders", value: "214", icon: Building2 },
            { label: "Total Projects", value: "89", icon: FolderKanban },
            { label: "Total Plots", value: "5,204", icon: Grid3X3 },
            { label: "Total Leads", value: "1,847", icon: Users },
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

        {/* City Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-accent" /> City-wise Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cityStats.map((city) => (
                <div key={city.city} className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-semibold">{city.city}</h3>
                    <span className="text-xs font-body text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-success" /> Active
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-lg font-heading font-bold">{city.builders}</p>
                      <p className="text-xs font-body text-muted-foreground">Builders</p>
                    </div>
                    <div>
                      <p className="text-lg font-heading font-bold">{city.projects}</p>
                      <p className="text-xs font-body text-muted-foreground">Projects</p>
                    </div>
                    <div>
                      <p className="text-lg font-heading font-bold">{city.plots.toLocaleString()}</p>
                      <p className="text-xs font-body text-muted-foreground">Plots</p>
                    </div>
                    <div>
                      <p className="text-lg font-heading font-bold">{city.leads}</p>
                      <p className="text-xs font-body text-muted-foreground">Leads</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminAnalytics;
