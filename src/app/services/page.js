"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Check, X, ArrowRight, MessageCircle } from "lucide-react";

const packages = {
  website: {
    title: "Website Development",
    icon: "🌐",
    description: "Professional, mobile-responsive websites engineered specifically to capture leads 24/7. We don't just build websites; we build high-performance sales tools.",
    stats: [
      { value: "7-14 days", label: "Quick delivery" },
      { value: "100%", label: "Mobile responsive" },
      { value: "24/7", label: "Lead capture" },
    ],
    overviewFeatures: ["Custom UI/UX Design", "Mobile-First Development", "On-Page SEO Optimization", "WhatsApp & Lead Form Integration", "Fast Loading Speed", "SSL Certificate & Security"],
    cards: [
      {
        name: "Launch Starter",
        price: "10,000",
        priceLabel: "one-time",
        bestFor: "Small local businesses",
        features: ["Single Page Website", "Mobile Responsive", "Contact / Lead Form", "WhatsApp Chat Integration"],
        cta: "Get Started →",
        href: "/contact",
      },
      {
        name: "Business Essential",
        tag: "⭐ Most Popular",
        price: "17,000",
        priceLabel: "one-time",
        bestFor: "SMEs",
        features: ["Up to 5 Pages", "Mobile Responsive", "Contact / Lead Form", "Basic SEO Setup", "Google Analytics", "Blog Setup"],
        cta: "Get Started →",
        href: "/contact",
        popular: true,
      },
      {
        name: "Growth",
        price: "30,000",
        priceLabel: "one-time",
        bestFor: "Growing brands",
        features: ["8–10 Pages", "Mobile Responsive", "Contact / Lead Form", "Basic SEO Setup", "Google Analytics", "Blog Setup"],
        cta: "Get Started →",
        href: "/contact",
      },
    ],
  },
  smm: {
    title: "Website + Social Media",
    header: "Website + SMM",
    subtext: "Build Your Complete Digital Footprint",
    strip: ["🌐 Websites", "📸 Instagram", "👥 Facebook", "📍 Google Business", "🎯 Lead Generation"],
    icon: "📱",
    description: "Dominate your niche by combining a world-class website with an active, high-engagement social media presence. We handle the content, you handle the sales.",
    stats: [
      { value: "₹15,000", label: "per month" },
      { value: "12-18", label: "monthly posts" },
    ],
    overviewFeatures: ["Everything in Website Dev", "12-18 Monthly Posts", "High-Engagement Reels", "Profile Optimization", "Community Management", "Performance Reporting"],
    cards: [
      {
        name: "Launch Starter",
        price: "15,000",
        priceLabel: "/month",
        bestFor: "New small businesses",
        features: [
          { text: "Starter Website", included: true },
          { text: "12 pieces / month", included: true },
          { text: "OMM (Reviews & DMs)", included: true },
          { text: "Profile Optimization", included: true },
          { text: "Highlights Setup", included: true },
        ],
        cta: "Get Started →",
        href: "/contact",
      },
      {
        name: "Business Essential",
        tag: "⭐ Most Popular",
        price: "22,000",
        priceLabel: "/month",
        bestFor: "SMEs wanting leads",
        features: [
          { text: "Business Website", included: true },
          { text: "15 pieces / month", included: true },
          { text: "Profile Optimization", included: true },
          { text: "Highlights Setup", included: true },
          { text: "OMM (Reviews & DMs)", included: true },
        ],
        cta: "Get More Clients →",
        href: "/contact",
        popular: true,
      },
      {
        name: "Growth",
        price: "27,000",
        priceLabel: "/month",
        bestFor: "Growing brands",
        features: [
          { text: "Premium Website", included: true },
          { text: "18 pieces / month", included: true },
          { text: "Profile Optimization", included: true },
          { text: "Highlights Setup", included: true },
          { text: "OMM (Reviews & DMs)", included: true },
        ],
        cta: "Scale Your Business →",
        href: "/contact",
      },
    ],
  },
  launch: {
    title: "Digital Business Launch",
    header: "Digital Business Launch Program",
    subtext: "3-Month Complete Digital Setup",
    strip: ["🌐 Websites", "📱 Social Media", "🔍 Google", "💬 WhatsApp", "⚙️ Profile Optimization"],
    icon: "🚀",
    description: "A complete 3-month intensive program to set up your entire digital identity and lead funnel from scratch.",
    stats: [
      { value: "₹40,000", label: "3 months" },
      { value: "5", label: "core components" },
    ],
    overviewFeatures: ["Premium Business Website", "3-Month Social Media", "Google Business Setup", "WhatsApp Business", "Lead Management", "30 Days Support"],
    cards: [
      {
        name: "Launch Starter",
        subtitle: "Starter Digital Setup",
        price: "40,000",
        priceLabel: "/ 3 months",
        features: ["Website", "12 pieces / month", "Google Business Profile", "WhatsApp Business Setup", "WhatsApp Automation", "Profile Optimization"],
        cta: "Get Started Now →",
        href: "/contact",
      },
      {
        name: "Business Essential",
        tag: "⭐ Most Popular",
        subtitle: "SME Growth Accelerator",
        price: "55,000",
        priceLabel: "/ 3 months",
        features: ["Business Website", "15 pieces / month", "Google Optimization", "WhatsApp Business Setup", "WhatsApp Automation", "Profile Optimization", "Highlights Setup"],
        cta: "Get More Clients →",
        href: "/contact",
        popular: true,
      },
      {
        name: "Growth",
        subtitle: "Premium Full-Scale Package",
        price: "75,000",
        priceLabel: "/ 3 months",
        features: ["Premium Website", "19 pieces / month", "Google Optimization", "WhatsApp Business Setup", "WhatsApp Lead Funnel", "Profile Optimization", "OMM (Reviews & DMs)"],
        cta: "Scale Your Business →",
        href: "/contact",
      },
    ],
  },
};

const comparisonFeatures = [
  { name: "Price Range", website: "₹10K-30K", smm: "₹15K-27K/mo", launch: "₹40K-75K" },
  { name: "Commitment", website: "One-time", smm: "upto 12 months", launch: "3 months" },
  { name: "Website Development", website: true, smm: true, launch: true },
  { name: "Instagram & Facebook", website: false, smm: true, launch: true },
  { name: "Content Creation", website: false, smm: true, launch: true },
  { name: "Profile Optimization", website: false, smm: true, launch: true },
  { name: "Google Business Setup", website: false, smm: false, launch: true },
  { name: "Google Optimization", website: false, smm: false, launch: true },
  { name: "WhatsApp Setup", website: false, smm: false, launch: true },
  { name: "WhatsApp Lead Funnel", website: false, smm: false, launch: true },
  { name: "Review & DM Mgmt", website: false, smm: true, launch: true },
  { name: "Lead Capture System", website: "Basic", smm: true, launch: true },
  { name: "Best For", website: "Basic presence", smm: "Long-term marketing", launch: "Complete launch" },
];

import { usePathname } from "next/navigation";

export default function ServicesPage() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("website");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      console.log("ServicesPage: Hash Changed to", hash);
      let targetTab = null;
      if (hash === "#website-development") targetTab = "website";
      else if (hash === "#website-smm") targetTab = "smm";
      else if (hash === "#launch-program") targetTab = "launch";

      if (targetTab) {
        console.log("ServicesPage: Switching to Tab", targetTab);
        setActiveTab(targetTab);
        // Soft delay to allow React to render the new tab content before scrolling
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("popstate", handleHash);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("popstate", handleHash);
    };
  }, [pathname]);

  const currentPkg = packages[activeTab];

  return (
    <main className="bg-navy min-h-screen pt-32 pb-20 px-6 lg:px-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto text-white">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <span className="text-blue text-xs font-semibold tracking-widest uppercase mb-4 block">Our Packages</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 max-w-3xl mx-auto leading-tight">
            Everything Your Business Needs to <span className="text-blue">Grow Online</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Three focused packages built around real business outcomes. Pick what fits your stage — start small, scale when ready.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {Object.keys(packages).map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? "bg-blue/15 border-blue/35 text-blue"
                    : "bg-white/4 border-white/8 text-white/50 hover:bg-white/8"
                }`}
              >
                {packages[key].title}
              </button>
            );
          })}
        </div>

        {/* Package Heading (Conditional) */}
        {(currentPkg.header || currentPkg.subtext) && (
          <div 
            id={activeTab === "website" ? "website-development" : activeTab === "smm" ? "website-smm" : "launch-program"}
            className="text-center mb-12 animate-in fade-in duration-500"
          >
            {currentPkg.header && <h2 className="text-2xl font-bold text-white mb-2">{currentPkg.header}</h2>}
            {currentPkg.subtext && <p className="text-white/50">{currentPkg.subtext}</p>}
            {currentPkg.strip && (
              <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-white/40">
                {currentPkg.strip.join(" · ")}
              </div>
            )}
          </div>
        )}

        {/* Service Overview Card (like static HTML) */}
        {currentPkg.description && (
          <div className="mb-16 animate-in fade-in duration-500">
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-8 md:p-10">
              <div className="flex items-center gap-4 mb-5">
                <span className="text-4xl">{currentPkg.icon}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white font-heading" style={{ margin: 0 }}>{currentPkg.title}</h2>
              </div>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">{currentPkg.description}</p>

              <div className="rounded-xl border border-white/6 bg-white/[0.03] p-6 md:p-8">
                {/* Stats Row */}
                <div className={`grid gap-8 mb-8 ${currentPkg.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {currentPkg.stats.map((stat, i) => (
                    <div key={i}>
                      <div className="text-2xl md:text-3xl font-bold text-blue">{stat.value}</div>
                      <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Features Heading */}
                <h4 className="text-white font-semibold text-sm mb-4" style={{ fontFamily: 'var(--font-heading)' }}>What&apos;s Included:</h4>

                {/* 2-Column Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {currentPkg.overviewFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                      <Check size={16} className="text-blue shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link href="/contact" className="inline-block mt-8 px-8 py-3 bg-blue text-white rounded-xl text-sm font-bold tracking-wide hover:bg-blue-dark transition-all duration-300 no-underline shadow-lg shadow-blue/20">
                  Get Started →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {currentPkg.cards.map((card, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-2xl transition-all duration-500 flex flex-col h-full border ${
                card.popular
                  ? "bg-blue/6 border-blue/30 lg:scale-[1.03] lg:z-10 shadow-[0_20px_48px_rgba(59,130,246,0.15)]"
                  : "bg-white/2 border-white/8"
              }`}
            >
              {card.tag && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue/15 text-blue text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-blue/20 whitespace-nowrap">
                  {card.tag}
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{card.name}</h3>
                {card.subtitle && <p className="text-blue text-[10px] font-bold uppercase tracking-widest mb-2">{card.subtitle}</p>}
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-3xl font-bold text-white">₹{card.price}</span>
                  <span className="text-white/40 text-sm">{card.priceLabel}</span>
                </div>
                {card.bestFor && <p className="text-white/40 text-[11px] mt-2 italic font-medium">Best for: {card.bestFor}</p>}
              </div>

              <div className="h-px bg-white/5 w-full mb-6"></div>

              <ul className="space-y-4 mb-8 flex-grow">
                {card.features.map((feature, i) => {
                  const isString = typeof feature === "string";
                  const text = isString ? feature : feature.text;
                  const included = isString ? true : feature.included;

                  return (
                    <li key={i} className={`flex items-start gap-3 text-sm transition-colors duration-300 ${included ? "text-white/70" : "text-white/30"}`}>
                      {included ? (
                        <Check size={16} className="text-[#22C55E] mt-0.5 shrink-0" />
                      ) : (
                        <X size={16} className="text-white/20 mt-0.5 shrink-0" />
                      )}
                      <span>{text}</span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href={card.href}
                className={`w-full py-4 rounded-xl text-center text-sm font-bold tracking-wide transition-all duration-300 no-underline ${
                  card.popular
                    ? "bg-blue text-white hover:bg-blue-dark shadow-xl shadow-blue/20"
                    : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
                }`}
              >
                {card.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">Not Sure Which Package is Right?</h2>
            <p className="text-white/50">Compare all three packages side by side.</p>
          </div>

          <div className="relative">
            <div className="md:hidden text-center text-[10px] text-white/30 uppercase tracking-[0.2em] mb-4">
              ← scroll to compare →
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/6 bg-white/[0.02] shadow-2xl">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-blue/[0.08]">
                    <th className="p-6 text-white font-semibold font-heading border-b border-white/5">Feature</th>
                    <th className="p-6 text-white font-semibold font-heading border-b border-white/5 text-center">Web Dev</th>
                    <th className="p-6 text-white font-semibold font-heading border-b border-white/5 text-center">Web+SMM</th>
                    <th className="p-6 text-white font-semibold font-heading border-b border-white/5 text-center">Launch Program</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr key={i} className={`${i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"} hover:bg-white/[0.04] transition-colors`}>
                      <td className="p-5 text-white/80 text-sm font-medium border-b border-white/5">{row.name}</td>
                      <td className="p-5 text-center border-b border-white/5">
                        {renderValue(row.website)}
                      </td>
                      <td className="p-5 text-center border-b border-white/5">
                        {renderValue(row.smm)}
                      </td>
                      <td className="p-5 text-center border-b border-white/5">
                        {renderValue(row.launch)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

function renderValue(val) {
  if (val === true) return <Check size={20} className="text-[#22C55E] mx-auto" />;
  if (val === false) return <span className="text-white/20 font-light">—</span>;
  return <span className="text-white/70 text-sm px-2 font-medium">{val}</span>;
}
