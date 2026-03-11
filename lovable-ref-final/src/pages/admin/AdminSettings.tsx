import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Save, Settings, Shield, AlertTriangle, Users, Package } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const initialDisputes = [
  { id: "1", buyer: "Rahul Sharma", builder: "Skyline Developers", type: "Incorrect Plot Info", status: "Open", date: "2026-02-25" },
  { id: "2", buyer: "Priya Mehta", builder: "Prime Realtors", type: "Price Mismatch", status: "Under Review", date: "2026-02-22" },
  { id: "3", buyer: "Vikram Kumar", builder: "Metro Developers", type: "Unavailable Plot Listed", status: "Resolved", date: "2026-02-18" },
];

const inactivePlots = [
  { plot: "E-14", project: "Green Valley", builder: "Heritage Builders", lastUpdated: "2026-01-05", days: 56 },
  { plot: "F-03", project: "Sunset Enclave", builder: "Skyline Developers", lastUpdated: "2026-01-12", days: 49 },
  { plot: "G-21", project: "Palm City Phase I", builder: "Prime Realtors", lastUpdated: "2026-01-20", days: 41 },
];

const AdminSettings = () => {
  const { toast } = useToast();
  const [matchThreshold, setMatchThreshold] = useState("60");
  const [requirementExpiry, setRequirementExpiry] = useState("30");
  const [plotAutoArchive, setPlotAutoArchive] = useState("60");
  const [disputes, setDisputes] = useState(initialDisputes);

  const handleSaveSettings = () => {
    toast({ title: "Settings Saved", description: "Platform settings have been updated." });
  };

  const handleDisputeAction = (id: string, action: string) => {
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, status: action } : d));
    toast({ title: "Dispute Updated", description: `Dispute status changed to ${action}.` });
  };

  const handleOverrideAvailability = (plot: string) => {
    toast({ title: "Availability Overridden", description: `Plot ${plot} has been marked as unavailable.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Platform Settings</h1>
          <p className="text-muted-foreground font-body text-sm">Configure match engine, quality controls, and manage disputes</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Engine Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" /> Match Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="font-body">Match Threshold (%)</Label>
                <Input type="number" min="0" max="100" value={matchThreshold} onChange={(e) => setMatchThreshold(e.target.value)} />
                <p className="text-xs font-body text-muted-foreground">Only matches ≥ this score will generate lead events.</p>
              </div>
              <div className="space-y-2">
                <Label className="font-body">Requirement Expiry (days)</Label>
                <Input type="number" value={requirementExpiry} onChange={(e) => setRequirementExpiry(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="font-body">Plot Auto-Archive (days inactive)</Label>
                <Input type="number" value={plotAutoArchive} onChange={(e) => setPlotAutoArchive(e.target.value)} />
              </div>
              <Button className="gap-2" onClick={handleSaveSettings}><Save className="h-4 w-4" /> Save Settings</Button>
            </CardContent>
          </Card>

          {/* Quality Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Quality Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "OTP Verification", status: "Enabled", desc: "Phone OTP required for all registrations" },
                { label: "Lead Duplication Prevention", status: "Enabled", desc: "Same buyer-plot pair generates only one lead" },
                { label: "Builder Response Tracking", status: "Enabled", desc: "Track builder response time to leads" },
                { label: "Requirement Auto-Expiry", status: "Active", desc: `Requirements expire after ${requirementExpiry} days` },
                { label: "Plot Auto-Archive", status: "Active", desc: `Plots archived after ${plotAutoArchive} days inactive` },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <div>
                    <p className="text-sm font-body font-medium">{item.label}</p>
                    <p className="text-xs font-body text-muted-foreground">{item.desc}</p>
                  </div>
                  <Badge variant="active">{item.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Disputes */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" /> Disputes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-body">Buyer</TableHead>
                  <TableHead className="font-body">Builder</TableHead>
                  <TableHead className="font-body">Type</TableHead>
                  <TableHead className="font-body">Status</TableHead>
                  <TableHead className="font-body">Date</TableHead>
                  <TableHead className="font-body">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {disputes.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-body text-sm">{d.buyer}</TableCell>
                    <TableCell className="font-body text-sm">{d.builder}</TableCell>
                    <TableCell className="font-body text-sm">{d.type}</TableCell>
                    <TableCell>
                      <Badge variant={d.status === "Open" ? "warning" : d.status === "Resolved" ? "active" : "info"}>{d.status}</Badge>
                    </TableCell>
                    <TableCell className="font-body text-xs text-muted-foreground">{d.date}</TableCell>
                    <TableCell>
                      <Select onValueChange={(v) => handleDisputeAction(d.id, v)}>
                        <SelectTrigger className="w-32 font-body text-xs"><SelectValue placeholder="Action" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Under Review">Review</SelectItem>
                          <SelectItem value="Resolved">Resolve</SelectItem>
                          <SelectItem value="Escalated">Escalate</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Inactive Inventory */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-lg flex items-center gap-2">
              <Package className="h-5 w-5 text-muted-foreground" /> Inactive Inventory Monitor
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-body">Plot</TableHead>
                  <TableHead className="font-body">Project</TableHead>
                  <TableHead className="font-body">Builder</TableHead>
                  <TableHead className="font-body">Last Updated</TableHead>
                  <TableHead className="font-body">Days Inactive</TableHead>
                  <TableHead className="font-body">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inactivePlots.map((p) => (
                  <TableRow key={p.plot}>
                    <TableCell className="font-body text-sm font-medium">{p.plot}</TableCell>
                    <TableCell className="font-body text-sm">{p.project}</TableCell>
                    <TableCell className="font-body text-sm">{p.builder}</TableCell>
                    <TableCell className="font-body text-xs text-muted-foreground">{p.lastUpdated}</TableCell>
                    <TableCell>
                      <Badge variant={p.days > 50 ? "destructive" : "warning"}>{p.days} days</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" className="text-xs" onClick={() => handleOverrideAvailability(p.plot)}>Override</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;
