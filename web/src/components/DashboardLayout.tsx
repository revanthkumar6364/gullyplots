"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Building2, LayoutDashboard, FolderKanban, Grid3X3, Users, LogOut, Bell, ChevronDown, Search, Heart, User, CreditCard, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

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

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    const navItems = user?.role === "admin" ? adminNav : user?.role === "builder" ? builderNav : buyerNav;
    const roleLabel = user?.role === "admin" ? "Admin" : user?.role === "builder" ? "Builder" : "Buyer";

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Top Nav */}
            <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
                <div className="flex items-center justify-between h-16 px-4 lg:px-8">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2">
                            <Building2 className="h-6 w-6 text-accent" />
                            <span className="text-lg font-heading font-bold">GullyPlots</span>
                        </Link>
                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body transition-colors ${isActive
                                            ? "bg-primary text-primary-foreground shadow-sm"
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
                        <Button variant="ghost" size="icon" className="relative h-9 w-9">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent" />
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="gap-2 font-body ml-2 hover:bg-secondary/50 transition-colors">
                                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold border border-primary/20">
                                        {user?.name?.charAt(0) || "U"}
                                    </div>
                                    <span className="hidden sm:inline text-sm font-medium">{user?.name}</span>
                                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 p-1 animate-in fade-in zoom-in duration-200">
                                <DropdownMenuItem className="font-body text-[10px] uppercase tracking-wider text-muted-foreground px-2 py-1.5" disabled>
                                    {roleLabel} Account
                                </DropdownMenuItem>
                                <div className="h-px bg-border my-1" />
                                <DropdownMenuItem className="font-body cursor-pointer focus:bg-destructive/10 focus:text-destructive flex items-center gap-2 px-2 py-2 text-sm transition-colors" onClick={handleLogout}>
                                    <LogOut className="h-4 w-4" /> Log Out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Mobile nav (Horizontal Scroll) */}
                <div className="md:hidden flex overflow-x-auto gap-1 px-4 py-2 bg-secondary/30 scrollbar-hide border-t border-border/50">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body whitespace-nowrap transition-colors ${isActive ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"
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
}
