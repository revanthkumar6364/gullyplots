import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Building2, Upload, Save } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

const BuilderProfile = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [profile, setProfile] = useState({
    companyName: "Skyline Developers Pvt. Ltd.",
    rera: "RERA/MH/2024/001234",
    gst: "27AABCS1429B1ZN",
    address: "301, Business Hub, FC Road, Pune - 411004",
    phone: "+91 20 2567 8900",
    email: "info@skylinedev.com",
    description: "Skyline Developers has been delivering premium residential plots and townships across Maharashtra for over 15 years. RERA registered, ISO certified.",
    yearsInBusiness: "15",
  });

  const handleSave = () => {
    toast({ title: "Profile Saved", description: "Your company profile has been updated successfully." });
  };

  const handleLogoUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        toast({ title: "Logo Uploaded", description: `"${file.name}" has been set as your company logo.` });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">Company Profile</h1>
            <p className="text-muted-foreground font-body text-sm">Manage your builder company details</p>
          </div>
          <Badge variant="active">Approved</Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Logo Upload */}
          <Card>
            <CardHeader><CardTitle className="font-heading text-base">Company Logo</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <div className="h-32 w-32 rounded-xl bg-secondary flex items-center justify-center border-2 border-dashed border-border overflow-hidden">
                {logoPreview ? (
                  <img src={logoPreview} alt="Company logo" className="h-full w-full object-cover" />
                ) : (
                  <Building2 className="h-12 w-12 text-muted-foreground" />
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              <Button variant="outline" size="sm" className="gap-2" onClick={handleLogoUpload}>
                <Upload className="h-4 w-4" /> Upload Logo
              </Button>
            </CardContent>
          </Card>

          {/* Details Form */}
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="font-heading text-base">Company Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-body">Company Name</Label>
                  <Input value={profile.companyName} onChange={(e) => setProfile({ ...profile, companyName: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">RERA Number</Label>
                  <Input value={profile.rera} onChange={(e) => setProfile({ ...profile, rera: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">GST Number (Optional)</Label>
                  <Input value={profile.gst} onChange={(e) => setProfile({ ...profile, gst: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Years in Business</Label>
                  <Input type="number" value={profile.yearsInBusiness} onChange={(e) => setProfile({ ...profile, yearsInBusiness: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Phone</Label>
                  <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Email</Label>
                  <Input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label className="font-body">Office Address</Label>
                  <Input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label className="font-body">Description</Label>
                  <Textarea value={profile.description} onChange={(e) => setProfile({ ...profile, description: e.target.value })} rows={3} className="font-body" />
                </div>
              </div>
              <Button className="mt-6 gap-2" onClick={handleSave}><Save className="h-4 w-4" /> Save Profile</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuilderProfile;
