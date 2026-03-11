import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Users, Eye, Star } from "lucide-react";
import { useState } from "react";

interface Notification {
  id: string;
  type: "new_lead" | "repeat_view" | "high_intent" | "system";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "new_lead", title: "New Lead Received", description: "Rahul Sharma is interested in Plot A-12, Green Meadows Phase II. Match score: 92%.", timestamp: "1 hour ago", read: false },
  { id: "2", type: "high_intent", title: "High Intent Buyer", description: "Priya Mehta has shortlisted 3 plots and viewed your project 8 times.", timestamp: "3 hours ago", read: false },
  { id: "3", type: "repeat_view", title: "Buyer Viewed Plot 5 Times", description: "Vikram Kumar has viewed Plot C-22 in Sunrise Heights multiple times.", timestamp: "6 hours ago", read: true },
  { id: "4", type: "new_lead", title: "New Lead Received", description: "Anita Desai is interested in Plot A-03, Sunrise Heights. Match score: 71%.", timestamp: "1 day ago", read: true },
  { id: "5", type: "system", title: "12 Plots Need Update", description: "Some plots in Green Meadows haven't been updated in 30+ days.", timestamp: "2 days ago", read: true },
  { id: "6", type: "new_lead", title: "New Lead Received", description: "Suresh Patil is interested in Plot B-07, Green Meadows. Match score: 65%.", timestamp: "3 days ago", read: true },
];

const typeIcon = (type: string) => {
  switch (type) {
    case "new_lead": return <Users className="h-4 w-4 text-primary" />;
    case "repeat_view": return <Eye className="h-4 w-4 text-info" />;
    case "high_intent": return <Star className="h-4 w-4 text-accent" />;
    default: return <Bell className="h-4 w-4 text-muted-foreground" />;
  }
};

const BuilderNotifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">Notifications</h1>
            <p className="text-muted-foreground font-body text-sm">{unreadCount} unread</p>
          </div>
          {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllRead}>Mark All Read</Button>}
        </div>
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card key={n.id} className={`cursor-pointer transition-all hover:shadow-md ${!n.read ? "border-primary/30 bg-primary/5" : ""}`} onClick={() => markRead(n.id)}>
              <CardContent className="py-4 flex items-start gap-4">
                <div className="mt-0.5">{typeIcon(n.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-body font-semibold text-sm">{n.title}</p>
                    {!n.read && <Badge variant="default" className="text-[10px] px-1.5 py-0">New</Badge>}
                  </div>
                  <p className="text-sm font-body text-muted-foreground">{n.description}</p>
                  <p className="text-xs font-body text-muted-foreground mt-1">{n.timestamp}</p>
                </div>
                {!n.read && <div className="h-2.5 w-2.5 rounded-full bg-primary mt-2 shrink-0" />}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuilderNotifications;
