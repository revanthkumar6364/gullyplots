import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, TrendingDown, CheckCircle, AlertTriangle, MapPin } from "lucide-react";
import { useState } from "react";

interface Notification {
  id: string;
  type: "match" | "price_drop" | "sold" | "system";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  plot?: string;
  project?: string;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "match", title: "New Match Found", description: "Plot A-12 in Green Meadows Phase II matches your requirement with 92% score.", timestamp: "2 hours ago", read: false, plot: "A-12", project: "Green Meadows Phase II" },
  { id: "2", type: "price_drop", title: "Price Drop Alert", description: "Plot B-01 in Sunrise Heights price reduced from ₹38L to ₹36L.", timestamp: "5 hours ago", read: false, plot: "B-01", project: "Sunrise Heights" },
  { id: "3", type: "sold", title: "Plot Sold", description: "Plot C-10 in Palm City Phase III that you saved has been sold.", timestamp: "1 day ago", read: true, plot: "C-10", project: "Palm City Phase III" },
  { id: "4", type: "match", title: "3 New Matches", description: "Your requirement for Hinjewadi, Pune has 3 new matching plots.", timestamp: "1 day ago", read: true },
  { id: "5", type: "system", title: "Requirement Expiring", description: "Your requirement for Wagholi will expire in 7 days. Update to keep it active.", timestamp: "2 days ago", read: true },
  { id: "6", type: "price_drop", title: "Price Drop Alert", description: "Plot D-08 in Lake View Residency price reduced by 5%.", timestamp: "3 days ago", read: true, plot: "D-08", project: "Lake View Residency" },
];

const typeIcon = (type: string) => {
  switch (type) {
    case "match": return <MapPin className="h-4 w-4 text-primary" />;
    case "price_drop": return <TrendingDown className="h-4 w-4 text-success" />;
    case "sold": return <AlertTriangle className="h-4 w-4 text-destructive" />;
    default: return <Bell className="h-4 w-4 text-info" />;
  }
};

const BuyerNotifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold">Notifications</h1>
            <p className="text-muted-foreground font-body text-sm">{unreadCount} unread notifications</p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllRead}>Mark All Read</Button>
          )}
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <Card
              key={n.id}
              className={`cursor-pointer transition-all hover:shadow-md ${!n.read ? "border-primary/30 bg-primary/5" : ""}`}
              onClick={() => markRead(n.id)}
            >
              <CardContent className="py-4 flex items-start gap-4">
                <div className="mt-0.5">{typeIcon(n.type)}</div>
                <div className="flex-1 min-w-0">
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

export default BuyerNotifications;
