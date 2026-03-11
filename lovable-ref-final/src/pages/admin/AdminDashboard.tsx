import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, FolderKanban, Grid3X3, Users, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const stats = [
  { label: "Total Builders", value: "214", icon: Building2, color: "text-primary" },
  { label: "Active Projects", value: "89", icon: FolderKanban, color: "text-emerald-medium" },
  { label: "Total Plots", value: "5,204", icon: Grid3X3, color: "text-accent" },
  { label: "Monthly Leads", value: "1,847", icon: Users, color: "text-info" },
];

const initialApprovals = [
  { id: "1", name: "Heritage Builders", type: "Builder", date: "2026-02-25", status: "Pending" },
  { id: "2", name: "Heritage Greens - Kharadi", type: "Project", date: "2026-02-24", status: "Pending" },
  { id: "3", name: "Metro Developers", type: "Builder", date: "2026-02-23", status: "Pending" },
  { id: "4", name: "Palm City Phase III", type: "Project", date: "2026-02-22", status: "Pending" },
];

const AdminDashboard = () => {
  const [approvals, setApprovals] = useState(initialApprovals);
  const { toast } = useToast();

  const handleApprove = (id: string, name: string) => {
    setApprovals(approvals.filter((a) => a.id !== id));
    toast({ title: "Approved", description: `"${name}" has been approved successfully.` });
  };

  const handleReject = (id: string, name: string) => {
    setApprovals(approvals.filter((a) => a.id !== id));
    toast({ title: "Rejected", description: `"${name}" has been rejected.`, variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground font-body text-sm">Platform overview and management</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-body text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
                </div>
                <s.icon className={`h-6 w-6 ${s.color}`} />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" /> Pending Approvals
              </CardTitle>
              <Badge variant="warning">{approvals.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {approvals.length === 0 && (
                <p className="text-sm font-body text-muted-foreground text-center py-4">No pending approvals 🎉</p>
              )}
              {approvals.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <div>
                    <p className="text-sm font-body font-medium">{item.name}</p>
                    <p className="text-xs font-body text-muted-foreground">{item.type} · {item.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="success" className="text-xs" onClick={() => handleApprove(item.id, item.name)}>Approve</Button>
                    <Button size="sm" variant="outline" className="text-xs" onClick={() => handleReject(item.id, item.name)}>Reject</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" /> Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { msg: "42 plots haven't been updated in 30+ days", severity: "warning" },
                { msg: "3 builder accounts flagged for review", severity: "destructive" },
                { msg: "Match threshold currently set at 60%", severity: "info" },
                { msg: "12 new builders registered this week", severity: "success" },
              ].map((alert, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  {alert.severity === "success" ? <CheckCircle className="h-4 w-4 mt-0.5 text-success" /> : <AlertTriangle className={`h-4 w-4 mt-0.5 ${alert.severity === "destructive" ? "text-destructive" : alert.severity === "warning" ? "text-warning" : "text-info"}`} />}
                  <p className="text-sm font-body">{alert.msg}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
