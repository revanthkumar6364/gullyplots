import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ArrowLeft, Building2, MapPin, Phone, Mail, Globe, FileText,
  FolderKanban, Clock, AlertTriangle, CheckCircle, Ban, History,
  Star, Users, TrendingUp, Calendar
} from "lucide-react";

// Mock data — same shape as AdminBuilders
const mockBuilders = [
  {
    id: "1", name: "Skyline Developers", rera: "RERA/MH/2024/001234", city: "Pune",
    phone: "+91 98765 43210", email: "info@skylinedev.com", website: "skylinedev.com",
    gst: "27AABCS1429B1ZB", established: "2018",
    status: "Approved" as const, joinedDate: "2024-06-15",
    projects: [
      { id: "p1", name: "Skyline Heights", location: "Hinjewadi, Pune", plots: 48, sold: 32, status: "Active" },
      { id: "p2", name: "Skyline Meadows", location: "Wakad, Pune", plots: 24, sold: 24, status: "Completed" },
      { id: "p3", name: "Skyline Greens", location: "Baner, Pune", plots: 60, sold: 12, status: "Active" },
      { id: "p4", name: "Skyline Valley", location: "Kharadi, Pune", plots: 36, sold: 0, status: "Upcoming" },
    ],
    stats: { totalLeads: 142, conversionRate: 18, responseRate: 92, avgResponseTime: "2.4 hrs", totalRevenue: "₹2.4L", rating: 4.6 },
    suspensionHistory: [],
  },
  {
    id: "2", name: "Heritage Builders", rera: "RERA/MH/2025/005678", city: "Mumbai",
    phone: "+91 98765 11111", email: "contact@heritage.in", website: "",
    gst: "27AABCH2345C1ZA", established: "2022",
    status: "Pending" as const, joinedDate: "2026-02-28",
    projects: [],
    stats: { totalLeads: 0, conversionRate: 0, responseRate: 0, avgResponseTime: "—", totalRevenue: "₹0", rating: 0 },
    suspensionHistory: [],
  },
  {
    id: "5", name: "Golden Homes", rera: "RERA/TN/2024/007890", city: "Chennai",
    phone: "+91 98765 55555", email: "hello@goldenhomes.in", website: "goldenhomes.in",
    gst: "33AABCG7890D1ZC", established: "2020",
    status: "Temporarily Suspended" as const, joinedDate: "2025-01-10",
    projects: [
      { id: "p5", name: "Golden Enclave", location: "OMR, Chennai", plots: 30, sold: 18, status: "Active" },
      { id: "p6", name: "Golden Villas", location: "Tambaram, Chennai", plots: 20, sold: 8, status: "Active" },
    ],
    stats: { totalLeads: 64, conversionRate: 12, responseRate: 68, avgResponseTime: "6.1 hrs", totalRevenue: "₹85K", rating: 3.8 },
    suspensionHistory: [
      { id: "s1", action: "Temporarily Suspended", reason: "Unverified RERA documents", date: "2026-02-20", duration: "30 days", by: "Admin User" },
    ],
  },
];

type BuilderStatus = "Approved" | "Pending" | "Temporarily Suspended" | "On Hold" | "Permanently Suspended" | "Blacklisted";

const statusVariant = (s: BuilderStatus) => {
  switch (s) {
    case "Approved": return "active" as const;
    case "Pending": return "pending" as const;
    case "Temporarily Suspended": case "On Hold": return "warning" as const;
    case "Permanently Suspended": case "Blacklisted": return "destructive" as const;
    default: return "secondary" as const;
  }
};

const projectStatusVariant = (s: string) => {
  if (s === "Active") return "active" as const;
  if (s === "Completed") return "default" as const;
  return "secondary" as const;
};

const AdminBuilderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const builder = mockBuilders.find((b) => b.id === id);

  if (!builder) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Building2 className="h-12 w-12 text-muted-foreground" />
          <p className="text-muted-foreground font-body">Builder not found.</p>
          <Button variant="outline" onClick={() => navigate("/admin/builders")}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Builders
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  let totalPlots = 0;
  let totalSold = 0;
  for (const p of builder.projects) { totalPlots += p.plots; totalSold += p.sold; }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/builders")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-heading font-bold truncate">{builder.name}</h1>
              <Badge variant={statusVariant(builder.status as BuilderStatus)}>{builder.status}</Badge>
            </div>
            <p className="text-sm text-muted-foreground font-body mt-1 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {builder.city} · Joined {builder.joinedDate}
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {builder.status === "Pending" && (
              <>
                <Button size="sm" variant="success" className="gap-1.5"><CheckCircle className="h-4 w-4" /> Approve</Button>
                <Button size="sm" variant="outline" className="gap-1.5"><Ban className="h-4 w-4" /> Reject</Button>
              </>
            )}
            {builder.status === "Approved" && (
              <Button size="sm" variant="outline" className="gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10">
                <Ban className="h-4 w-4" /> Suspend
              </Button>
            )}
            {["Temporarily Suspended", "On Hold", "Permanently Suspended"].includes(builder.status) && (
              <Button size="sm" variant="outline" className="gap-1.5">
                <CheckCircle className="h-4 w-4" /> Reactivate
              </Button>
            )}
          </div>
        </div>

        {/* Company Info + Stats */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Company Details */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-heading">Company Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: FileText, label: "RERA", value: builder.rera },
                { icon: Phone, label: "Phone", value: builder.phone },
                { icon: Mail, label: "Email", value: builder.email },
                { icon: Globe, label: "Website", value: builder.website || "—" },
                { icon: FileText, label: "GST", value: builder.gst },
                { icon: Calendar, label: "Est.", value: builder.established },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-body">{item.label}</p>
                    <p className="text-sm font-body truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Performance Stats */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-heading">Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Leads", value: builder.stats.totalLeads, icon: Users },
                  { label: "Conversion Rate", value: `${builder.stats.conversionRate}%`, icon: TrendingUp },
                  { label: "Response Rate", value: `${builder.stats.responseRate}%`, icon: CheckCircle },
                  { label: "Avg Response", value: builder.stats.avgResponseTime, icon: Clock },
                  { label: "Revenue", value: builder.stats.totalRevenue, icon: FolderKanban },
                  { label: "Rating", value: builder.stats.rating > 0 ? `${builder.stats.rating} ★` : "—", icon: Star },
                ].map((stat) => (
                  <div key={stat.label} className="stat-card !p-4 flex items-start gap-3">
                    <stat.icon className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground font-body">{stat.label}</p>
                      <p className="text-lg font-heading font-bold">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex gap-6 text-sm font-body">
                <div><span className="text-muted-foreground">Total Plots:</span> <strong>{totalPlots}</strong></div>
                <div><span className="text-muted-foreground">Sold:</span> <strong>{totalSold}</strong></div>
                <div><span className="text-muted-foreground">Available:</span> <strong>{totalPlots - totalSold}</strong></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-accent" /> Projects ({builder.projects.length})
            </CardTitle>
            <CardDescription className="font-body">All projects listed by this builder</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {builder.projects.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-body">Project</TableHead>
                    <TableHead className="font-body">Location</TableHead>
                    <TableHead className="font-body">Plots</TableHead>
                    <TableHead className="font-body">Sold</TableHead>
                    <TableHead className="font-body">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {builder.projects.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-body font-medium">{p.name}</TableCell>
                      <TableCell className="font-body text-sm text-muted-foreground">{p.location}</TableCell>
                      <TableCell className="font-body text-sm">{p.plots}</TableCell>
                      <TableCell className="font-body text-sm">{p.sold}</TableCell>
                      <TableCell><Badge variant={projectStatusVariant(p.status)}>{p.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-sm font-body text-muted-foreground text-center py-8">No projects listed yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Suspension History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading flex items-center gap-2">
              <History className="h-4 w-4 text-accent" /> Suspension History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {builder.suspensionHistory.length > 0 ? (
              <div className="space-y-3">
                {builder.suspensionHistory.map((log) => (
                  <div key={log.id} className="p-3 rounded-lg bg-secondary/50 border border-border space-y-1">
                    <div className="flex items-center justify-between">
                      <Badge variant={log.action === "Reactivated" ? "active" : "warning"} className="text-xs">{log.action}</Badge>
                      <span className="text-xs font-body text-muted-foreground">{log.date}</span>
                    </div>
                    <p className="text-sm font-body">{log.reason}</p>
                    {log.duration && (
                      <p className="text-xs font-body text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Duration: {log.duration}
                      </p>
                    )}
                    <p className="text-xs font-body text-muted-foreground">By: {log.by}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-body text-muted-foreground text-center py-4">No suspension history — clean record.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminBuilderDetail;
