import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Building2, LayoutDashboard, FolderKanban, Grid3X3, Users, LogOut, Bell, ChevronDown, Search, Heart, User, CreditCard, Settings } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const builderNav = [
  { label: "Dashboard", href: "/builder", icon: LayoutDashboard },
  { label: "Profile", href: "/builder/profile", icon: Building2 },
  { label: "Projects", href: "/builder/projects", icon: FolderKanban },
  { label: "Plots", href: "/builder/plots", icon: Grid3X3 },
  { label: "Leads", href: "/builder/leads", icon: Users },
  { label: "Notifications", href: "/builder/notifications", icon: Bell },
  { label: "Subscription", href: "/builder/subscription", icon: CreditCard },
];

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Builders", href: "/admin/builders", icon: Building2 },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Master Data", href: "/admin/masters", icon: Grid3X3 },
  { label: "Analytics", href: "/admin/analytics", icon: Users },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

const buyerNav = [
  { label: "Dashboard", href: "/buyer", icon: LayoutDashboard },
  { label: "Profile", href: "/buyer/profile", icon: User },
  { label: "Requirements", href: "/buyer/requirements", icon: FolderKanban },
  { label: "Matches", href: "/buyer/matches", icon: Grid3X3 },
  { label: "Search", href: "/buyer/search", icon: Search },
  { label: "Saved", href: "/buyer/saved", icon: Heart },
  { label: "Notifications", href: "/buyer/notifications", icon: Bell },
];

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = user?.role === "admin" ? adminNav : user?.role === "builder" ? builderNav : buyerNav;
  const roleLabel = user?.role === "admin" ? "Admin" : user?.role === "builder" ? "Builder" : "Buyer";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="text-lg font-heading font-bold">GullyPlots</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 font-body">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="hidden sm:inline text-sm">{user?.name}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="font-body text-xs text-muted-foreground" disabled>{roleLabel} Account</DropdownMenuItem>
                <DropdownMenuItem className="font-body" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden flex overflow-x-auto gap-1 px-4 pb-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body whitespace-nowrap transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>
      <main className="p-4 lg:p-8 max-w-7xl mx-auto">{children}</main>
    </div>
  );
};

export default DashboardLayout;
