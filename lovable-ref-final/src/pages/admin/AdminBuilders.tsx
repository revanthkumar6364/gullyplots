import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, AlertTriangle, History, Ban, CheckCircle, ShieldX, Clock, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

type BuilderStatus = "Approved" | "Pending" | "Temporarily Suspended" | "On Hold" | "Permanently Suspended" | "Blacklisted";
type SuspensionType = "Temporarily Suspended" | "On Hold" | "Permanently Suspended" | "Blacklisted";

interface SuspensionLog {
  id: string;
  action: string;
  reason: string;
  date: string;
  duration?: string;
  by: string;
}

interface Builder {
  id: string;
  name: string;
  rera: string;
  city: string;
  projects: number;
  status: BuilderStatus;
  suspensionHistory: SuspensionLog[];
}

const initialBuilders: Builder[] = [
  { id: "1", name: "Skyline Developers", rera: "RERA/MH/2024/001234", city: "Pune", projects: 4, status: "Approved", suspensionHistory: [] },
  { id: "2", name: "Heritage Builders", rera: "RERA/MH/2025/005678", city: "Mumbai", projects: 0, status: "Pending", suspensionHistory: [] },
  { id: "3", name: "Metro Developers", rera: "RERA/KA/2024/009012", city: "Bangalore", projects: 0, status: "Pending", suspensionHistory: [] },
  { id: "4", name: "Prime Realtors", rera: "RERA/MH/2023/003456", city: "Pune", projects: 6, status: "Approved", suspensionHistory: [] },
  { id: "5", name: "Golden Homes", rera: "RERA/TN/2024/007890", city: "Chennai", projects: 2, status: "Temporarily Suspended", suspensionHistory: [
    { id: "s1", action: "Temporarily Suspended", reason: "Unverified RERA documents", date: "2026-02-20", duration: "30 days", by: "Admin User" },
  ]},
];

const statusVariant = (s: BuilderStatus) => {
  switch (s) {
    case "Approved": return "active" as const;
    case "Pending": return "pending" as const;
    case "Temporarily Suspended": return "warning" as const;
    case "On Hold": return "warning" as const;
    case "Permanently Suspended": return "destructive" as const;
    case "Blacklisted": return "destructive" as const;
    default: return "secondary" as const;
  }
};

const AdminBuilders = () => {
  const [search, setSearch] = useState("");
  const [builders, setBuilders] = useState(initialBuilders);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Suspension dialog state
  const [suspendDialog, setSuspendDialog] = useState(false);
  const [selectedBuilder, setSelectedBuilder] = useState<Builder | null>(null);
  const [suspensionType, setSuspensionType] = useState<SuspensionType>("Temporarily Suspended");
  const [suspensionReason, setSuspensionReason] = useState("");
  const [suspensionDuration, setSuspensionDuration] = useState("7");

  // History dialog
  const [historyDialog, setHistoryDialog] = useState(false);
  const [historyBuilder, setHistoryBuilder] = useState<Builder | null>(null);

  const filtered = builders.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));

  const handleApprove = (id: string) => {
    setBuilders(builders.map((b) => b.id === id ? { ...b, status: "Approved" as BuilderStatus } : b));
    const builder = builders.find((b) => b.id === id);
    toast({ title: "Builder Approved", description: `"${builder?.name}" has been approved and notified.` });
  };

  const handleReject = (id: string) => {
    setBuilders(builders.map((b) => b.id === id ? { ...b, status: "Permanently Suspended" as BuilderStatus } : b));
    const builder = builders.find((b) => b.id === id);
    toast({ title: "Builder Rejected", description: `"${builder?.name}" has been rejected.`, variant: "destructive" });
  };

  const openSuspendDialog = (builder: Builder) => {
    setSelectedBuilder(builder);
    setSuspensionType("Temporarily Suspended");
    setSuspensionReason("");
    setSuspensionDuration("7");
    setSuspendDialog(true);
  };

  const handleSuspend = () => {
    if (!selectedBuilder || !suspensionReason.trim()) {
      toast({ title: "Reason Required", description: "Please provide a reason for suspension.", variant: "destructive" });
      return;
    }
    const log: SuspensionLog = {
      id: crypto.randomUUID(),
      action: suspensionType,
      reason: suspensionReason,
      date: new Date().toISOString().split("T")[0],
      duration: suspensionType === "Temporarily Suspended" ? `${suspensionDuration} days` : undefined,
      by: "Admin User",
    };
    setBuilders(builders.map((b) =>
      b.id === selectedBuilder.id
        ? { ...b, status: suspensionType as BuilderStatus, suspensionHistory: [...b.suspensionHistory, log] }
        : b
    ));
    toast({
      title: `Builder ${suspensionType}`,
      description: `"${selectedBuilder.name}" has been ${suspensionType.toLowerCase()}. Builder has been notified.`,
    });
    setSuspendDialog(false);
  };

  const handleReactivate = (id: string) => {
    const builder = builders.find((b) => b.id === id);
    const log: SuspensionLog = {
      id: crypto.randomUUID(),
      action: "Reactivated",
      reason: "Account restored by admin",
      date: new Date().toISOString().split("T")[0],
      by: "Admin User",
    };
    setBuilders(builders.map((b) =>
      b.id === id
        ? { ...b, status: "Approved" as BuilderStatus, suspensionHistory: [...b.suspensionHistory, log] }
        : b
    ));
    toast({ title: "Builder Reactivated", description: `"${builder?.name}" has been reactivated and notified.` });
  };

  const openHistory = (builder: Builder) => {
    setHistoryBuilder(builder);
    setHistoryDialog(true);
  };

  const isSuspended = (s: BuilderStatus) =>
    ["Temporarily Suspended", "On Hold", "Permanently Suspended", "Blacklisted"].includes(s);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Builder Management</h1>
          <p className="text-muted-foreground font-body text-sm">Review, approve, and manage builder accounts</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: "Total", value: builders.length, color: "text-foreground" },
            { label: "Approved", value: builders.filter(b => b.status === "Approved").length, color: "text-emerald-medium" },
            { label: "Pending", value: builders.filter(b => b.status === "Pending").length, color: "text-accent" },
            { label: "Suspended", value: builders.filter(b => isSuspended(b.status)).length, color: "text-destructive" },
            { label: "Blacklisted", value: builders.filter(b => b.status === "Blacklisted").length, color: "text-destructive" },
          ].map(s => (
            <Card key={s.label} className="stat-card !p-4">
              <p className="text-xs font-body text-muted-foreground">{s.label}</p>
              <p className={`text-xl font-heading font-bold ${s.color}`}>{s.value}</p>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search builders..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 font-body" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-body">Company</TableHead>
                  <TableHead className="font-body">RERA</TableHead>
                  <TableHead className="font-body">City</TableHead>
                  <TableHead className="font-body">Projects</TableHead>
                  <TableHead className="font-body">Status</TableHead>
                  <TableHead className="font-body">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-body font-medium">{b.name}</TableCell>
                    <TableCell className="font-body text-sm text-muted-foreground">{b.rera}</TableCell>
                    <TableCell className="font-body text-sm">{b.city}</TableCell>
                    <TableCell className="font-body text-sm">{b.projects}</TableCell>
                    <TableCell><Badge variant={statusVariant(b.status)}>{b.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1.5 flex-wrap">
                        <Button size="sm" variant="ghost" className="text-xs gap-1" onClick={() => navigate(`/admin/builders/${b.id}`)}>
                          <Eye className="h-3 w-3" /> View
                        </Button>
                        {b.status === "Pending" && (
                          <>
                            <Button size="sm" variant="success" className="text-xs" onClick={() => handleApprove(b.id)}>Approve</Button>
                            <Button size="sm" variant="outline" className="text-xs" onClick={() => handleReject(b.id)}>Reject</Button>
                          </>
                        )}
                        {b.status === "Approved" && (
                          <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => openSuspendDialog(b)}>
                            <Ban className="h-3 w-3" /> Suspend
                          </Button>
                        )}
                        {isSuspended(b.status) && b.status !== "Blacklisted" && (
                          <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => handleReactivate(b.id)}>
                            <CheckCircle className="h-3 w-3" /> Reactivate
                          </Button>
                        )}
                        {b.suspensionHistory.length > 0 && (
                          <Button size="sm" variant="ghost" className="text-xs gap-1" onClick={() => openHistory(b)}>
                            <History className="h-3 w-3" /> History
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Suspension Dialog */}
      <Dialog open={suspendDialog} onOpenChange={setSuspendDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" /> Suspend Builder
            </DialogTitle>
            <DialogDescription className="font-body">
              Suspending <strong>{selectedBuilder?.name}</strong>. The builder will be notified automatically.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="font-body">Suspension Type</Label>
              <Select value={suspensionType} onValueChange={(v) => setSuspensionType(v as SuspensionType)}>
                <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Temporarily Suspended">Temporarily Suspended</SelectItem>
                  <SelectItem value="On Hold">On Hold (Manual Review)</SelectItem>
                  <SelectItem value="Permanently Suspended">Permanently Suspended</SelectItem>
                  <SelectItem value="Blacklisted">Blacklisted</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {suspensionType === "Temporarily Suspended" && (
              <div className="space-y-2">
                <Label className="font-body">Duration</Label>
                <Select value={suspensionDuration} onValueChange={setSuspensionDuration}>
                  <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="14">14 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="60">60 Days</SelectItem>
                    <SelectItem value="90">90 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label className="font-body">Reason for Suspension *</Label>
              <Textarea
                value={suspensionReason}
                onChange={(e) => setSuspensionReason(e.target.value)}
                placeholder="Describe the reason for this suspension..."
                rows={3}
                className="font-body"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSuspendDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleSuspend}>Confirm Suspension</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={historyDialog} onOpenChange={setHistoryDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading flex items-center gap-2">
              <History className="h-5 w-5 text-primary" /> Suspension History
            </DialogTitle>
            <DialogDescription className="font-body">{historyBuilder?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {historyBuilder?.suspensionHistory.map((log) => (
              <div key={log.id} className="p-3 rounded-lg bg-secondary/50 border border-border space-y-1">
                <div className="flex items-center justify-between">
                  <Badge variant={log.action === "Reactivated" ? "active" : "warning"} className="text-xs">{log.action}</Badge>
                  <span className="text-xs font-body text-muted-foreground">{log.date}</span>
                </div>
                <p className="text-sm font-body">{log.reason}</p>
                {log.duration && <p className="text-xs font-body text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Duration: {log.duration}</p>}
                <p className="text-xs font-body text-muted-foreground">By: {log.by}</p>
              </div>
            ))}
            {(!historyBuilder?.suspensionHistory || historyBuilder.suspensionHistory.length === 0) && (
              <p className="text-sm font-body text-muted-foreground text-center py-4">No suspension history.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AdminBuilders;
