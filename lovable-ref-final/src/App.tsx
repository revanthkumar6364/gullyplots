import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import BuilderDashboard from "./pages/builder/BuilderDashboard";
import BuilderProfile from "./pages/builder/BuilderProfile";
import BuilderProjects from "./pages/builder/BuilderProjects";
import BuilderPlots from "./pages/builder/BuilderPlots";
import BuilderLeads from "./pages/builder/BuilderLeads";
import BuilderNotifications from "./pages/builder/BuilderNotifications";
import BuilderSubscription from "./pages/builder/BuilderSubscription";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBuilders from "./pages/admin/AdminBuilders";
import AdminBuilderDetail from "./pages/admin/AdminBuilderDetail";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminMasters from "./pages/admin/AdminMasters";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSettings from "./pages/admin/AdminSettings";
import BuyerDashboard from "./pages/buyer/BuyerDashboard";
import BuyerProfile from "./pages/buyer/BuyerProfile";
import BuyerRequirements from "./pages/buyer/BuyerRequirements";
import BuyerMatches from "./pages/buyer/BuyerMatches";
import BuyerSearch from "./pages/buyer/BuyerSearch";
import BuyerSaved from "./pages/buyer/BuyerSaved";
import BuyerNotifications from "./pages/buyer/BuyerNotifications";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            {/* Builder Routes */}
            <Route path="/builder" element={<BuilderDashboard />} />
            <Route path="/builder/profile" element={<BuilderProfile />} />
            <Route path="/builder/projects" element={<BuilderProjects />} />
            <Route path="/builder/plots" element={<BuilderPlots />} />
            <Route path="/builder/leads" element={<BuilderLeads />} />
            <Route path="/builder/notifications" element={<BuilderNotifications />} />
            <Route path="/builder/subscription" element={<BuilderSubscription />} />
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/builders" element={<AdminBuilders />} />
            <Route path="/admin/builders/:id" element={<AdminBuilderDetail />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/masters" element={<AdminMasters />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            {/* Buyer Routes */}
            <Route path="/buyer" element={<BuyerDashboard />} />
            <Route path="/buyer/profile" element={<BuyerProfile />} />
            <Route path="/buyer/requirements" element={<BuyerRequirements />} />
            <Route path="/buyer/matches" element={<BuyerMatches />} />
            <Route path="/buyer/search" element={<BuyerSearch />} />
            <Route path="/buyer/saved" element={<BuyerSaved />} />
            <Route path="/buyer/notifications" element={<BuyerNotifications />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
