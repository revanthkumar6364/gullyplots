"use client";

import { Button } from "@/components/ui/button";
import { Building2, MapPin, BarChart3, Users, ArrowRight, Shield, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const features = [
  { icon: MapPin, title: "Plot-Level Matching", desc: "Our engine matches buyers to individual plots, not just projects — precision you won't find elsewhere." },
  { icon: BarChart3, title: "Smart Scoring", desc: "Every match is scored on location, budget, amenities & preferences so you see what matters most." },
  { icon: Users, title: "Verified Builders", desc: "Every builder is RERA-verified and admin-approved before their projects go live." },
  { icon: Shield, title: "Transparent Inventory", desc: "Real-time plot availability with price history — no hidden surprises." },
];

const stats = [
  { value: "5,000+", label: "Plots Listed" },
  { value: "200+", label: "Verified Builders" },
  { value: "15+", label: "Cities" },
  { value: "98%", label: "Match Accuracy" },
];

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Building2 className="h-7 w-7 text-accent" />
            <span className="text-xl font-heading font-bold text-foreground">GullyPlots</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-secondary-foreground font-medium">
            <a href="#features" className="text-sm hover:text-accent transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm hover:text-accent transition-colors">How It Works</a>
            <a href="#stats" className="text-sm hover:text-accent transition-colors">Stats</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="font-semibold" onClick={() => router.push("/auth/login")}>Log In</Button>
            <Button size="sm" className="gradient-primary font-bold px-6" onClick={() => router.push("/auth/register")}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center transition-transform duration-[10s] scale-105 hover:scale-100" />
          <div className="absolute inset-0 gradient-hero opacity-85" />
        </div>
        <div className="relative container mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <span className="inline-block mb-5 px-4 py-1.5 rounded-full text-[10px] font-bold bg-accent/20 text-accent border border-accent/30 backdrop-blur-md uppercase tracking-[0.18em]">
              India's First Match-First Plot Marketplace
            </span>

            {/* Hero Headline — reduced from text-8xl */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-5 leading-[1.1] tracking-tight">
              Find Your Perfect Plot,<br />
              <span className="text-accent italic underline decoration-accent/30 underline-offset-8">Matched to You</span>
            </h1>

            {/* Subtitle — reduced from text-2xl */}
            <p className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              GullyPlots' advanced engine connects you with premium plots tailored to your
              location, budget, and lifestyle. Precision results, zero hassle.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* Buyer Button */}
              <Button
                size="lg"
                className="h-13 px-8 gradient-primary text-base font-semibold min-w-[200px] shadow-xl shadow-primary/20 hover:scale-105 transition-all group"
                onClick={() => router.push("/auth/register?role=BUYER")}
              >
                I'm a Buyer <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              {/* Builder Button — consistent accent/primary border instead of white/40 */}
              <Button
                size="lg"
                className="h-13 px-8 text-base font-semibold min-w-[200px] bg-white/10 border border-white/25 text-white hover:bg-accent hover:border-accent hover:text-white backdrop-blur-xl hover:scale-105 transition-all"
                onClick={() => router.push("/auth/register?role=BUILDER")}
              >
                I'm a Builder <Building2 className="ml-2 h-5 w-5" />
              </Button>
            </div>

          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-1 h-10 rounded-full bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 bg-card border-y border-border/50 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/20 rounded-full blur-[80px]" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {/* Uniform stat number with hover color shift */}
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary group-hover:text-accent transition-colors duration-300">{stat.value}</div>
                <div className="text-xs font-semibold text-muted-foreground mt-2 uppercase tracking-[0.18em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -z-10" />
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 leading-tight">Why GullyPlots?</h2>
            <p className="text-muted-foreground text-base leading-relaxed">Built for transparency, efficiency, and scale. We're redefining how plots are discovered and traded.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="glass-card rounded-2xl p-8 hover:shadow-3xl hover:shadow-accent/10 transition-all duration-500 group relative overflow-hidden border-border/50"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full group-hover:bg-accent/10 transition-colors" />
                <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-lg shadow-accent/20">
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-base font-heading font-semibold text-foreground mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works / Journey Section */}
      <section id="how-it-works" className="py-24 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            {/* Title size reduced */}
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">The Journey</h2>
            <div className="h-1 w-16 gradient-primary mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto px-4">
            {[
              { step: "01", title: "Share Vision", desc: "Define your ideal plot location, budget, and specific lifestyle requirements." },
              { step: "02", title: "Intelligent Match", desc: "Our AI engine scans thousands of verified listings to find your match instantly." },
              { step: "03", title: "Direct Connect", desc: "Talk directly to verified builders, skip the brokerage, and own your land." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="text-center relative group"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
              >
                {/* Number: reduced from text-8xl, consistent muted color for all */}
                <div className="text-5xl font-heading font-bold text-primary/20 mb-4 group-hover:text-primary/30 transition-colors duration-300 leading-none">
                  {item.step}
                </div>
                <h3 className="text-base font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden lg:block absolute top-[30%] left-[78%] w-[44%] h-px border-t-2 border-dotted border-primary/20 -z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden mx-4 my-16 rounded-[2rem] shadow-2xl shadow-primary/20">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80')] bg-cover bg-fixed mix-blend-overlay opacity-30" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 tracking-tight">Your Future Grounded.</h2>
          <p className="text-white/80 text-base md:text-lg mb-12 max-w-xl mx-auto font-medium leading-relaxed">
            Join the verified marketplace of plot buyers and premier builders across India.
          </p>
          <Button size="lg" className="h-14 px-10 bg-white text-primary hover:bg-white/90 text-base font-bold shadow-2xl shadow-black/30 transition-all hover:scale-105 rounded-xl group" onClick={() => router.push("/auth/register")}>
            Start Matching Now <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-card border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <Building2 className="h-7 w-7 text-accent" />
                <span className="font-heading font-bold text-2xl">GullyPlots</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-sm mb-3 leading-relaxed">
                The smart marketplace for verified residential plots. Eliminate uncertainty with precision matching.
              </p>
              <p className="text-xs text-muted-foreground/60 font-medium">
                Managing <span className="text-accent font-semibold">₹50 Cr+</span> in verified plot inventory across India.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-sm mb-5 uppercase tracking-[0.2em]">Platform</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-accent transition-colors">Core Features</Link></li>
                <li><Link href="#how-it-works" className="hover:text-accent transition-colors">The Journey</Link></li>
                <li><Link href="#stats" className="hover:text-accent transition-colors">Network Reach</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-sm mb-5 uppercase tracking-[0.2em]">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Terms of Use</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-widest">© 2026 GullyPlots. All rights reserved.</p>
            <div className="flex gap-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
              <Shield className="h-5 w-5 text-primary" />
              <CheckCircle className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
