import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Zap, Crown, Shield } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "₹2,999",
    period: "/month",
    icon: Zap,
    features: ["Up to 2 Projects", "50 Plot Listings", "20 Lead Credits/month", "Email Support", "Basic Analytics"],
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹7,999",
    period: "/month",
    icon: Crown,
    features: ["Up to 10 Projects", "500 Plot Listings", "100 Lead Credits/month", "Priority Support", "Advanced Analytics", "Featured Listing Badge", "WhatsApp Notifications"],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "₹19,999",
    period: "/month",
    icon: Shield,
    features: ["Unlimited Projects", "Unlimited Plots", "Unlimited Lead Credits", "Dedicated Account Manager", "Custom Analytics Dashboard", "Featured + Verified Badge", "API Access", "White-label Reports"],
    popular: false,
  },
];

const creditPacks = [
  { credits: 25, price: "₹999", perLead: "₹40" },
  { credits: 50, price: "₹1,799", perLead: "₹36" },
  { credits: 100, price: "₹2,999", perLead: "₹30" },
  { credits: 250, price: "₹5,999", perLead: "₹24" },
];

const BuilderSubscription = () => {
  const { toast } = useToast();
  const [activePlan] = useState("professional");
  const [remainingCredits] = useState(72);
  const [tab, setTab] = useState<"plans" | "credits">("plans");

  const handleSelectPlan = (planId: string) => {
    toast({ title: "Plan Selected", description: `You selected the ${planId} plan. Payment gateway integration coming soon.` });
  };

  const handleBuyCredits = (credits: number) => {
    toast({ title: "Credits Purchase", description: `${credits} lead credits added. Payment gateway integration coming soon.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Subscription & Credits</h1>
          <p className="text-muted-foreground font-body text-sm">Manage your plan and lead credits</p>
        </div>

        {/* Current Status */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card className="stat-card">
            <p className="text-sm font-body text-muted-foreground">Current Plan</p>
            <p className="text-xl font-heading font-bold mt-1 capitalize">{activePlan}</p>
            <Badge variant="active" className="mt-2">Active</Badge>
          </Card>
          <Card className="stat-card">
            <p className="text-sm font-body text-muted-foreground">Lead Credits Remaining</p>
            <p className="text-xl font-heading font-bold mt-1">{remainingCredits}</p>
            <p className="text-xs font-body text-muted-foreground mt-2">Resets in 18 days</p>
          </Card>
          <Card className="stat-card">
            <p className="text-sm font-body text-muted-foreground">Next Billing</p>
            <p className="text-xl font-heading font-bold mt-1">₹7,999</p>
            <p className="text-xs font-body text-muted-foreground mt-2">March 15, 2026</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <Button variant={tab === "plans" ? "default" : "outline"} size="sm" onClick={() => setTab("plans")}>Subscription Plans</Button>
          <Button variant={tab === "credits" ? "default" : "outline"} size="sm" onClick={() => setTab("credits")}>Buy Lead Credits</Button>
        </div>

        {tab === "plans" ? (
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.id} className={`relative ${plan.popular ? "border-primary shadow-lg" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="text-xs">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <plan.icon className="h-8 w-8 mx-auto text-primary mb-2" />
                  <CardTitle className="font-heading text-lg">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-heading font-bold">{plan.price}</span>
                    <span className="text-sm font-body text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm font-body">
                        <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={plan.id === activePlan ? "outline" : "default"}
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    {plan.id === activePlan ? "Current Plan" : "Select Plan"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {creditPacks.map((pack) => (
              <Card key={pack.credits} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6 text-center">
                  <CreditCard className="h-8 w-8 mx-auto text-primary mb-3" />
                  <p className="text-3xl font-heading font-bold">{pack.credits}</p>
                  <p className="text-xs font-body text-muted-foreground mb-1">Lead Credits</p>
                  <p className="text-lg font-heading font-bold text-primary">{pack.price}</p>
                  <p className="text-xs font-body text-muted-foreground mb-4">{pack.perLead}/lead</p>
                  <Button className="w-full" size="sm" onClick={() => handleBuyCredits(pack.credits)}>Buy Credits</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BuilderSubscription;
