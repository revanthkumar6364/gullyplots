import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Lead {
  id: string;
  buyer: string;
  phone: string;
  plot: string;
  project: string;
  matchScore: number;
  status: string;
  intent: string;
  createdAt: string;
}

const initialLeads: Lead[] = [
  { id: "1", buyer: "Rahul Sharma", phone: "+91 987****10", plot: "A-12", project: "Green Meadows", matchScore: 92, status: "New", intent: "High", createdAt: "2026-02-25" },
  { id: "2", buyer: "Priya Mehta", phone: "+91 987****20", plot: "B-05", project: "Green Meadows", matchScore: 85, status: "Contacted", intent: "High", createdAt: "2026-02-24" },
  { id: "3", buyer: "Vikram Kumar", phone: "+91 876****30", plot: "C-22", project: "Sunrise Heights", matchScore: 78, status: "Site Visit Scheduled", intent: "Medium", createdAt: "2026-02-23" },
  { id: "4", buyer: "Anita Desai", phone: "+91 765****40", plot: "A-03", project: "Sunrise Heights", matchScore: 71, status: "New", intent: "Medium", createdAt: "2026-02-22" },
  { id: "5", buyer: "Suresh Patil", phone: "+91 876****50", plot: "B-07", project: "Green Meadows", matchScore: 65, status: "Converted", intent: "High", createdAt: "2026-02-20" },
];

const statusOptions = ["New", "Contacted", "Site Visit Scheduled", "Converted", "Lost"];

const intentVariant = (i: string) => i === "High" ? "active" as const : i === "Medium" ? "pending" as const : "secondary" as const;
const statusVariant = (s: string) => {
  switch (s) {
    case "New": return "warning" as const;
    case "Contacted": return "info" as const;
    case "Site Visit Scheduled": return "active" as const;
    case "Converted": return "success" as const;
    case "Lost": return "destructive" as const;
    default: return "secondary" as const;
  }
};

const BuilderLeads = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [leads, setLeads] = useState(initialLeads);
  const { toast } = useToast();

  const filtered = leads.filter((l) => statusFilter === "all" || l.status === statusFilter);

  const handleUpdateStatus = (leadId: string, currentStatus: string) => {
    const currentIdx = statusOptions.indexOf(currentStatus);
    const nextStatus = statusOptions[Math.min(currentIdx + 1, statusOptions.length - 1)];
    if (nextStatus === currentStatus) {
      toast({ title: "No Update", description: "This lead is already at the final status." });
      return;
    }
    setLeads(leads.map((l) => l.id === leadId ? { ...l, status: nextStatus } : l));
    toast({ title: "Lead Updated", description: `Lead status changed to "${nextStatus}".` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">Leads</h1>
            <p className="text-muted-foreground font-body text-sm">Track and manage buyer leads</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Leads", value: String(leads.length) },
            { label: "High Intent", value: String(leads.filter((l) => l.intent === "High").length) },
            { label: "Conversion Rate", value: `${Math.round((leads.filter((l) => l.status === "Converted").length / leads.length) * 100)}%` },
            { label: "Avg Response Time", value: "2.4h" },
          ].map((s) => (
            <Card key={s.label} className="stat-card">
              <p className="text-sm font-body text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-heading text-lg">All Leads</CardTitle>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48 font-body"><SelectValue placeholder="Filter by status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Site Visit Scheduled">Site Visit</SelectItem>
                <SelectItem value="Converted">Converted</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-body">Buyer</TableHead>
                  <TableHead className="font-body">Plot</TableHead>
                  <TableHead className="font-body">Match</TableHead>
                  <TableHead className="font-body">Intent</TableHead>
                  <TableHead className="font-body">Status</TableHead>
                  <TableHead className="font-body">Date</TableHead>
                  <TableHead className="font-body">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <div>
                        <p className="font-body font-medium text-sm">{lead.buyer}</p>
                        <p className="font-body text-xs text-muted-foreground">{lead.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-body text-sm font-medium">{lead.plot}</p>
                        <p className="font-body text-xs text-muted-foreground">{lead.project}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-body font-bold text-primary">{lead.matchScore}%</TableCell>
                    <TableCell><Badge variant={intentVariant(lead.intent)}>{lead.intent}</Badge></TableCell>
                    <TableCell><Badge variant={statusVariant(lead.status)}>{lead.status}</Badge></TableCell>
                    <TableCell className="font-body text-xs text-muted-foreground">{lead.createdAt}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" className="font-body" onClick={() => handleUpdateStatus(lead.id, lead.status)}>
                        Update
                      </Button>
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

export default BuilderLeads;
