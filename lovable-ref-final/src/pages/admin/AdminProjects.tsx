import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShieldCheck, Upload, FileText } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

type ProjectStatus = "Active" | "Approved" | "Pending" | "Rejected" | "Closed";
type VerificationStatus = "Not Verified" | "RERA Verified" | "Authority Approved" | "Platform Verified";

interface ProjectRow {
  id: string;
  name: string;
  builder: string;
  city: string;
  plots: number;
  status: ProjectStatus;
  verification: VerificationStatus;
  verificationNote: string;
  documents: string[];
}

const initialProjects: ProjectRow[] = [
  { id: "1", name: "Green Meadows Phase II", builder: "Skyline Developers", city: "Pune", plots: 64, status: "Active", verification: "RERA Verified", verificationNote: "RERA docs verified", documents: ["RERA Certificate.pdf"] },
  { id: "2", name: "Heritage Greens", builder: "Skyline Developers", city: "Pune", plots: 32, status: "Pending", verification: "Not Verified", verificationNote: "", documents: [] },
  { id: "3", name: "Palm City Phase III", builder: "Prime Realtors", city: "Pune", plots: 45, status: "Pending", verification: "Not Verified", verificationNote: "", documents: [] },
  { id: "4", name: "Sunrise Heights", builder: "Skyline Developers", city: "Pune", plots: 48, status: "Approved", verification: "Platform Verified", verificationNote: "Platform team verified", documents: ["Site Plan.pdf"] },
];

const statusVariant = (s: ProjectStatus) => {
  switch (s) {
    case "Active": return "active" as const;
    case "Approved": return "success" as const;
    case "Pending": return "pending" as const;
    case "Rejected": return "destructive" as const;
    case "Closed": return "secondary" as const;
  }
};

const verificationVariant = (v: VerificationStatus) => {
  switch (v) {
    case "RERA Verified": return "success" as const;
    case "Authority Approved": return "active" as const;
    case "Platform Verified": return "active" as const;
    default: return "secondary" as const;
  }
};

const AdminProjects = () => {
  const [projects, setProjects] = useState(initialProjects);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Verification dialog
  const [verifyDialog, setVerifyDialog] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectRow | null>(null);
  const [verStatus, setVerStatus] = useState<VerificationStatus>("Not Verified");
  const [verNote, setVerNote] = useState("");

  const handleApprove = (id: string) => {
    setProjects(projects.map((p) => p.id === id ? { ...p, status: "Approved" as ProjectStatus } : p));
    const project = projects.find((p) => p.id === id);
    toast({ title: "Project Approved", description: `"${project?.name}" has been approved.` });
  };

  const handleReject = (id: string) => {
    setProjects(projects.map((p) => p.id === id ? { ...p, status: "Rejected" as ProjectStatus } : p));
    const project = projects.find((p) => p.id === id);
    toast({ title: "Project Rejected", description: `"${project?.name}" has been rejected.`, variant: "destructive" });
  };

  const openVerifyDialog = (project: ProjectRow) => {
    setSelectedProject(project);
    setVerStatus(project.verification);
    setVerNote(project.verificationNote);
    setVerifyDialog(true);
  };

  const handleVerify = () => {
    if (!selectedProject) return;
    setProjects(projects.map(p =>
      p.id === selectedProject.id ? { ...p, verification: verStatus, verificationNote: verNote } : p
    ));
    toast({ title: "Verification Updated", description: `"${selectedProject.name}" verification set to "${verStatus}".` });
    setVerifyDialog(false);
  };

  const handleDocUpload = () => {
    fileInputRef.current?.click();
  };

  const handleDocFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedProject) {
      setProjects(projects.map(p =>
        p.id === selectedProject.id ? { ...p, documents: [...p.documents, file.name] } : p
      ));
      toast({ title: "Document Uploaded", description: `"${file.name}" added to project documents.` });
      e.target.value = "";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Project Management</h1>
          <p className="text-muted-foreground font-body text-sm">Review, approve, and verify builder projects</p>
        </div>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-body">Project</TableHead>
                  <TableHead className="font-body">Builder</TableHead>
                  <TableHead className="font-body">City</TableHead>
                  <TableHead className="font-body">Plots</TableHead>
                  <TableHead className="font-body">Status</TableHead>
                  <TableHead className="font-body">Verification</TableHead>
                  <TableHead className="font-body">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-body font-medium">{p.name}</TableCell>
                    <TableCell className="font-body text-sm">{p.builder}</TableCell>
                    <TableCell className="font-body text-sm">{p.city}</TableCell>
                    <TableCell className="font-body text-sm">{p.plots}</TableCell>
                    <TableCell><Badge variant={statusVariant(p.status)}>{p.status}</Badge></TableCell>
                    <TableCell><Badge variant={verificationVariant(p.verification)} className="text-xs">{p.verification}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1.5 flex-wrap">
                        {p.status === "Pending" && (
                          <>
                            <Button size="sm" variant="success" className="text-xs" onClick={() => handleApprove(p.id)}>Approve</Button>
                            <Button size="sm" variant="outline" className="text-xs" onClick={() => handleReject(p.id)}>Reject</Button>
                          </>
                        )}
                        <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => openVerifyDialog(p)}>
                          <ShieldCheck className="h-3 w-3" /> Verify
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Verification Dialog */}
      <Dialog open={verifyDialog} onOpenChange={setVerifyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" /> Project Verification
            </DialogTitle>
            <DialogDescription className="font-body">{selectedProject?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="font-body">Verification Status</Label>
              <Select value={verStatus} onValueChange={(v) => setVerStatus(v as VerificationStatus)}>
                <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Not Verified">Not Verified</SelectItem>
                  <SelectItem value="RERA Verified">RERA Verified</SelectItem>
                  <SelectItem value="Authority Approved">Authority Approved</SelectItem>
                  <SelectItem value="Platform Verified">Platform Verified</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="font-body">Verification Note</Label>
              <Textarea value={verNote} onChange={(e) => setVerNote(e.target.value)} placeholder="Add notes about verification..." rows={3} className="font-body" />
            </div>
            <div className="space-y-2">
              <Label className="font-body">Verification Documents</Label>
              <input ref={fileInputRef} type="file" className="hidden" onChange={handleDocFile} />
              <Button variant="outline" size="sm" className="gap-2 w-full" onClick={handleDocUpload}>
                <Upload className="h-4 w-4" /> Upload Document
              </Button>
              {selectedProject?.documents && selectedProject.documents.length > 0 && (
                <div className="space-y-1 mt-2">
                  {selectedProject.documents.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-body text-muted-foreground p-2 bg-secondary rounded">
                      <FileText className="h-3 w-3" /> {doc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVerifyDialog(false)}>Cancel</Button>
            <Button onClick={handleVerify}>Save Verification</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AdminProjects;
