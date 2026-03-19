"use client";
import { useEffect } from "react";
import Link from "next/link";
import {
 ArrowRight,
 Target,
 Share2,
 Globe,
 Brain,
 MessageCircle,
 BarChart3,
 Settings,
 CheckCircle2,
 Users,
 TrendingUp,
 Clock,
 Zap,
 Star,
 Phone,
 ChevronRight,
 Search,
 LayoutDashboard,
 Rocket,
 MapPin,
 DollarSign,
 Mail,
} from "lucide-react";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { testimonials } from "@/data/testimonials";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import HeroStats from "@/components/HeroStats";
import ParticleHero from "@/components/ParticleHero";

const iconMap = {
 Target,
 Share2,
 Globe,
 Brain,
 MessageCircle,
 BarChart3,
 Settings,
 Rocket,
 TrendingUp
};

const metrics = [
 { value: "17+", label: "Brands Scaled", color: "text-white" },
 { value: "₹10Cr+", label: "Revenue Generated", color: "text-orange" },
 { value: "8.2x", label: "Average ROAS", color: "text-blue" },
];

const problems = [
  "Your business is invisible online",
  "Social media followers aren't turning into customers",
  "Ad budget is draining with no clear return",
  "Lead flow is unpredictable and stressful",
  "Competitors are stealing your traffic on Google",
  "You're guessing what works instead of knowing",
];

const solutions = [
  "Get a website that works 24/7 to convert visitors into leads",
  "Turn social media into a predictable revenue channel",
  "Stop wasting ad spend. Start scaling what actually converts.",
  "Wake up to a consistent pipeline of qualified leads",
  "Dominate search results and capture high-intent buyers",
  "See exactly where every rupee goes with clear, weekly dashboards",
];

const processSteps = [
  {
    num: "01",
    title: "Free Audit",
    desc: "Get a deep dive into your competitors, your current setup, and a custom 90-day roadmap.",
    icon: Search,
  },
  {
    num: "02",
    title: "Strategy Session",
    desc: "Align on your goals, your budget, and the exact services you need to scale.",
    icon: LayoutDashboard,
  },
  {
    num: "03",
    title: "Execution",
    desc: "Your content goes live, your ads run, and your leads start flowing within weeks.",
    icon: Zap,
  },
  {
    num: "04",
    title: "Reporting & Scale",
    desc: "Know exactly what's working with weekly dashboards. Double down on winners.",
    icon: Rocket,
  },
];

const homePackages = [
  {
    icon: "🌐",
    name: "Website Development",
    description: "A professional website built to rank and convert.",
    accent: "#3B82F6",
    href: "/services/website-development",
    tiers: [
      { name: "Launch Starter", price: "₹10,000", sub: "Single page · One-time" },
      { name: "Business Essential", price: "₹17,000", sub: "Up to 5 pages · One-time", popular: true },
      { name: "Growth", price: "₹30,000", sub: "8-10 pages · One-time" },
    ]
  },
  {
    icon: "📱",
    name: "Website + Social Media",
    description: "Your complete digital presence managed every month.",
    accent: "#22C55E",
    href: "/services/website-social-media",
    tiers: [
      { name: "Launch Starter", price: "₹15,000", sub: "12 posts/mo · Monthly" },
      { name: "Business Essential", price: "₹22,000", sub: "15 posts/mo · Monthly", popular: true },
      { name: "Growth", price: "₹27,000", sub: "18 posts/mo · Monthly" },
    ]
  },
  {
    icon: "🚀",
    name: "Digital Business Launch",
    description: "Everything set up in 3 months — website, social, Google and WhatsApp.",
    accent: "#F97316",
    href: "/services/digital-business-launch",
    tiers: [
      { name: "Launch Starter", price: "₹40,000", sub: "Complete setup · 3 months" },
      { name: "Business Essential", price: "₹55,000", sub: "SME Accelerator · 3 months", popular: true },
      { name: "Growth", price: "₹75,000", sub: "Full scale · 3 months" },
    ]
  }
];

export default function HomePage() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const items = document.querySelectorAll(".home-reveal");
    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
  <>
         {/* ═══════════════════════════════════════════════════
           HEADER / HERO SECTION
         ═══════════════════════════════════════════════════ */}
         <ParticleHero />

  {/* ═══════════════════════════════════════════════════
  SERVICES OVERVIEW
  ═══════════════════════════════════════════════════ */}
  <section 
  className="py-24 px-6 lg:px-12 relative overflow-hidden" 
  id="services"
  style={{ backgroundColor: "#0D0F14", borderTop: "1px solid rgba(255,255,255,0.06)" }}
  >
   {/* Modern background glow */}
   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue/5 blur-[120px] rounded-full -z-10 opacity-60"></div>
   
  <div 
    className="absolute inset-0 pointer-events-none z-0" 
    style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "30px 30px" }} 
  />
  <div className="max-w-7xl mx-auto relative z-10">
  <SectionHeader
  label="Your Growth Engine"
  title="Growth Services That Actually"
  titleAccent="Deliver"
  subtitle="Get specialist expertise. Pay fixed prices. Never get locked into a contract."
  />

  <div className="grid lg:grid-cols-3 gap-6 items-stretch">
    {homePackages.map((pkg, idx) => (
      <div
        key={pkg.name}
        className="home-reveal opacity-0 translate-y-10 group relative flex flex-col p-8 rounded-2xl transition-all duration-300"
        style={{ 
          background: "rgba(255,255,255,0.03)", 
          border: "1px solid rgba(255,255,255,0.07)",
          borderTop: `2px solid ${pkg.accent}`,
          transitionDelay: `${(idx + 1) * 0.1}s`
        }}
      >
        {/* Package Icon */}
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${pkg.accent}15`, fontSize: '22px' }}
        >
          {pkg.icon}
        </div>

        {/* Package Info */}
        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          {pkg.name}
        </h3>
        <p className="text-sm text-white/45 leading-relaxed mb-5" style={{ fontFamily: "var(--font-body)" }}>
          {pkg.description}
        </p>

        <div className="h-px bg-white/5 w-full mb-5"></div>

        {/* Sub-tiers */}
        <div className="flex flex-col flex-grow">
          {pkg.tiers.map((tier, tIdx) => (
            <div 
              key={tier.name}
              className={`flex justify-between items-start py-3 ${tIdx !== pkg.tiers.length - 1 ? 'border-bottom border-white/5' : ''}`}
              style={{ borderBottom: tIdx !== pkg.tiers.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
            >
              <div>
                <div className="text-sm font-medium text-white/75" style={{ fontFamily: "var(--font-body)" }}>
                  {tier.name}
                  {tier.popular && (
                    <span 
                      className="inline-block px-2 py-0.5 rounded text-[10px] font-bold ml-2 align-middle"
                      style={{ background: `${pkg.accent}20`, border: `1px solid ${pkg.accent}40`, color: pkg.accent }}
                    >
                      Popular
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-white/30 mt-0.5">{tier.sub}</div>
              </div>
              <div className="text-base font-bold" style={{ fontFamily: "var(--font-heading)", color: pkg.accent }}>
                {tier.price}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={pkg.href}
          className="mt-6 w-full py-3 rounded-lg text-center font-bold text-sm tracking-wide transition-all duration-200 no-underline"
          style={{ 
            background: 'transparent',
            border: `1.5px solid ${pkg.accent}66`,
            color: pkg.accent,
            fontFamily: "var(--font-heading)"
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = `${pkg.accent}15`;
            e.currentTarget.style.borderColor = pkg.accent;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = `${pkg.accent}66`;
          }}
        >
          Explore Package →
        </Link>

        {/* Hover Styles (Externalized to CSS or style block if needed, but here simple transitions) */}
        <style jsx>{`
          .group:hover {
            background: rgba(255,255,255,0.05) !important;
            border-color: ${pkg.accent}40 !important;
            transform: translateY(-4px);
            box-shadow: 0 20px 48px rgba(0,0,0,0.3);
          }
        `}</style>
      </div>
    ))}
  </div>

  {/* Bottom conversion CTA */}
  <div className="text-center mt-12 home-reveal opacity-0 translate-y-10" style={{ transitionDelay: '0.4s' }}>
    <p className="text-[14px] text-white/50" style={{ fontFamily: "var(--font-body)" }}>
      Not sure which package fits? We&apos;ll tell you in 15 minutes.{" "}
      <Link href="/contact" className="text-blue font-semibold no-underline hover:underline ml-1">
        Book a free call →
      </Link>
    </p>
  </div>
  </div>
  </section>

 {/* ═══════════════════════════════════════════════════
 PROBLEM-SOLUTION
 ═══════════════════════════════════════════════════ */}
 <section 
 className="py-24 px-6 lg:px-12"
 style={{ backgroundColor: "#0D0F14", borderTop: "1px solid rgba(255,255,255,0.06)" }}
 >
 <div className="max-w-7xl mx-auto">
 <SectionHeader
 label="The Numero Uno Advantage"
 title="Your Challenges."
 titleAccent="Solved."
 subtitle="Turn your biggest growth bottlenecks into predictable revenue streams."
 center
 />

 <div className="flex flex-col lg:flex-row max-w-5xl mx-auto overflow-hidden">
 {/* Problems */}
 <div className="flex-1 p-8 lg:p-12 relative" style={{ backgroundColor: "#0A0C11", borderRight: "1px solid rgba(79, 110, 247, 0.3)" }}>
 <div className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ background: "radial-gradient(circle at top left, rgba(79, 110, 247, 0.06) 0%, transparent 60%)" }} />
  <h3 className="text-lg card-h3 mb-6 flex items-center gap-3 relative z-10" style={{ color: "#FFFFFF" }}>
  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "var(--color-error)" }}>✗</span>
  Common Growth Struggles
  </h3>
 <ul className="space-y-5 relative z-10">
 {problems.map((p, i) => (
 <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--color-secondary)" }}>
 <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: "#BEBEBE" }} />
 {p}
 </li>
 ))}
 </ul>
 </div>

 {/* Solutions */}
 <div className="flex-1 p-8 lg:p-12" style={{ backgroundColor: "#0D0F14" }}>
  <h3 className="text-lg card-h3 mb-6 flex items-center gap-3" style={{ color: "var(--color-primary)" }}>
  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ backgroundColor: "rgba(34, 197, 94, 0.15)", color: "var(--color-success)" }}>
  <CheckCircle2 size={16} />
  </span>
  Your Growth Reimagined
  </h3>
  <ul className="space-y-5">
  {solutions.map((s, i) => (
  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--color-secondary)" }}>
  <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-success)" }} />
  {s}
  </li>
  ))}
  </ul>
 </div>
 </div>
 </div>
 </section>

 {/* ═══════════════════════════════════════════════════
 PROCESS
 ═══════════════════════════════════════════════════ */}
 <section 
 className="py-24 px-6 lg:px-12"
 style={{ backgroundColor: "#0D0F14", borderTop: "1px solid rgba(255,255,255,0.06)" }}
 >
 <div className="max-w-7xl mx-auto">
 <SectionHeader
 label="Your Roadmap"
 title="From Audit to"
 titleAccent="Scale in 4 Steps"
 subtitle="A sharp, transparent process designed so you can take back your time."
 center
 />

 {/* Desktop dashed line wrapper */}
 <div className="relative max-w-5xl mx-auto mt-16">
 <div className="hidden lg:block absolute top-[40px] left-0 w-full h-[1px] -z-10" style={{ borderTop: "1px dashed rgba(79, 110, 247, 0.3)" }}></div>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
 {processSteps.map((step) => (
 <div
 key={step.num}
 className="text-center group relative sitewide-card p-6 border-transparent bg-transparent mt-4"
 style={{ background: "transparent", borderColor: "transparent" }}
 >
 <div 
   className="w-20 h-20 rounded-full mx-auto relative flex items-center justify-center mb-6 z-10 transition-colors group-hover:bg-[#4F6EF725]"
   style={{ backgroundColor: "rgba(79, 110, 247, 0.08)", border: "1px solid rgba(79, 110, 247, 0.4)" }}
 >
   <div className="absolute inset-0 rounded-full pointer-events-none transition-opacity" style={{ background: "radial-gradient(circle, rgba(79, 110, 247, 0.05) 0%, transparent 80%)", transform: "scale(2.5)", zIndex: -1 }}></div>
   <span className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>{step.num}</span>
 </div>
 <h3 className="text-base font-bold mb-3" style={{ color: "#FFFFFF" }}>
 {step.title}
 </h3>
 <p className="text-[13px] leading-relaxed" style={{ color: "var(--color-secondary)" }}>
 {step.desc}
 </p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </section>

 {/* ===================================================
 CASE STUDIES - COMMENTED OUT
 =================================================== */}
 {/*
 <section 
 className="py-24 px-6 lg:px-12 relative"
 style={{ backgroundColor: "#0A0C11", borderTop: "1px solid rgba(255,255,255,0.06)" }}
 >
 <div 
   className="absolute inset-0 pointer-events-none z-0" 
   style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }} 
 />
 <div className="max-w-7xl mx-auto relative z-10">
 <SectionHeader
 label="Proven Outcomes"
 title="Real Results for"
 titleAccent="Real Businesses"
 subtitle="Stop guessing. Start scaling with confidence."
 center
 />

 <div className="grid md:grid-cols-3 gap-6 mb-8">
 <Link 
   href="/case-studies" 
   className="group sitewide-card p-8 no-underline text-center relative overflow-hidden transition-shadow"
   style={{ backgroundColor: "#13161F", borderTop: "3px solid var(--color-primary)" }}
 >
 <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--color-muted)" }}>Restaurant Chain</div>
 <div className="text-[clamp(36px,4vw,52px)] font-bold mb-2" style={{ color: "var(--color-primary)" }}>+204%</div>
 <div className="text-sm border-b border-white/5 pb-3 mb-3" style={{ color: "var(--color-secondary)" }}>Revenue Growth</div>
 <div className="text-[13px]" style={{ color: "var(--color-muted)" }}>₹4.2L → ₹12.8L monthly</div>
 <div className="mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-primary)" }}>Read Case Study →</div>
 </Link>
 <Link 
   href="/case-studies" 
   className="group sitewide-card p-8 no-underline text-center relative overflow-hidden transition-shadow"
   style={{ backgroundColor: "#13161F", borderTop: "3px solid var(--color-primary)" }}
 >
 <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--color-muted)" }}>Dental Clinic</div>
 <div className="text-[clamp(36px,4vw,52px)] font-bold mb-2" style={{ color: "var(--color-primary)" }}>+154%</div>
 <div className="text-sm border-b border-white/5 pb-3 mb-3" style={{ color: "var(--color-secondary)" }}>Patient Growth</div>
 <div className="text-[13px]" style={{ color: "var(--color-muted)" }}>56 → 142 monthly appointments</div>
 <div className="mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-primary)" }}>Read Case Study →</div>
 </Link>
 <Link 
   href="/case-studies" 
   className="group sitewide-card p-8 no-underline text-center relative overflow-hidden transition-shadow"
   style={{ backgroundColor: "#13161F", borderTop: "3px solid var(--color-primary)" }}
 >
 <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--color-muted)" }}>Fashion E-Commerce</div>
 <div className="text-[clamp(36px,4vw,52px)] font-bold mb-2" style={{ color: "var(--color-primary)" }}>+187%</div>
 <div className="text-sm border-b border-white/5 pb-3 mb-3" style={{ color: "var(--color-secondary)" }}>Sales Growth</div>
 <div className="text-[13px]" style={{ color: "var(--color-muted)" }}>₹8L → ₹23L monthly GMV</div>
 <div className="mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-primary)" }}>Read Case Study →</div>
 </Link>
 </div>

 <div className="text-center">
 <Link
 href="/case-studies"
 className="inline-flex items-center gap-2 cta-btn hover:underline no-underline"
 style={{ color: "var(--color-primary)", fontSize: "14px", fontWeight: "600" }}
 >
 View All Case Studies
 <ArrowRight size={14} />
 </Link>
 </div>
 </div>
 </section>
 */}







 {/* ═══════════════════════════════════════════════════
 FINAL CTA
 ═══════════════════════════════════════════════════ */}
 <CTASection
 headline="Join"
 headlineAccent="Winning Brands"
 subtitle="Know exactly what you pay. Get results that actually matter to your bottom line."
 primaryText="See How You'll Grow"
 primaryHref="/services"
 />

 </>
 );
}
