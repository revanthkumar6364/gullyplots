import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, User } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const CONTACT_MODES = ["Phone", "Email", "WhatsApp"];
const CITY_OPTIONS = ["Pune", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Delhi NCR"];

const BuyerProfile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState({
    name: user?.name || "Rahul Sharma",
    phone: user?.phone || "+91 98765 43210",
    email: user?.email || "buyer@gullyplots.com",
    preferredContact: "Phone",
    city: "Pune",
  });

  const handleSave = () => {
    if (!profile.name || !profile.phone || !profile.email) {
      toast({ title: "Missing Fields", description: "Name, Phone and Email are required.", variant: "destructive" });
      return;
    }
    toast({ title: "Profile Saved", description: "Your profile has been updated successfully." });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">My Profile</h1>
          <p className="text-muted-foreground font-body text-sm">Manage your personal details</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Avatar */}
          <Card>
            <CardHeader><CardTitle className="font-heading text-base">Profile Picture</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <div className="h-28 w-28 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-heading font-bold">
                {profile.name.charAt(0)}
              </div>
              <div className="text-center">
                <p className="font-body font-semibold">{profile.name}</p>
                <p className="text-xs font-body text-muted-foreground">Buyer Account</p>
              </div>
            </CardContent>
          </Card>

          {/* Details */}
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="font-heading text-base">Personal Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-body">Full Name <span className="text-destructive">*</span></Label>
                  <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Phone <span className="text-destructive">*</span></Label>
                  <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Email <span className="text-destructive">*</span></Label>
                  <Input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="font-body" />
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Preferred Contact Mode</Label>
                  <Select value={profile.preferredContact} onValueChange={(v) => setProfile({ ...profile, preferredContact: v })}>
                    <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CONTACT_MODES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label className="font-body">City</Label>
                  <Select value={profile.city} onValueChange={(v) => setProfile({ ...profile, city: v })}>
                    <SelectTrigger className="font-body"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CITY_OPTIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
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

export default BuyerProfile;
