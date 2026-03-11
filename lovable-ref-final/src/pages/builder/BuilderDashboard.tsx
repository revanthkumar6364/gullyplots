import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, FolderKanban, Grid3X3, Users, Plus, TrendingUp, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const stats = [
  { label: "Projects", value: "4", icon: FolderKanban, trend: "+1 this month" },
  { label: "Total Plots", value: "128", icon: Grid3X3, trend: "12 available" },
  { label: "Active Leads", value: "23", icon: Users, trend: "+5 this week" },
  { label: "Profile Views", value: "1,204", icon: Eye, trend: "+18% vs last month" },
];

const recentLeads = [
  { id: 1, buyer: "Rahul S.", plot: "A-12", project: "Green Meadows", score: 92, status: "New" },
  { id: 2, buyer: "Priya M.", plot: "B-05", project: "Green Meadows", score: 85, status: "Contacted" },
  { id: 3, buyer: "Vikram K.", plot: "C-22", project: "Sunrise Heights", score: 78, status: "Site Visit" },
  { id: 4, buyer: "Anita D.", plot: "A-03", project: "Sunrise Heights", score: 71, status: "New" },
];

const BuilderDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold">Builder Dashboard</h1>
            <p className="text-muted-foreground font-body text-sm">Welcome back, {user?.name}</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => navigate("/builder/projects")} className="gap-2">
              <Plus className="h-4 w-4" /> New Project
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-body text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
                  <p className="text-xs font-body text-muted-foreground mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-success" /> {s.trend}
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Leads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-heading text-lg">Recent Leads</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate("/builder/leads")}>View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
                      {lead.buyer.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-body font-medium">{lead.buyer}</p>
                      <p className="text-xs font-body text-muted-foreground">{lead.project} · Plot {lead.plot}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-body font-semibold text-primary">{lead.score}%</span>
                    <Badge variant={lead.status === "New" ? "warning" : lead.status === "Site Visit" ? "info" : "active"}>
                      {lead.status}
                    </Badge>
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

export default BuilderDashboard;
