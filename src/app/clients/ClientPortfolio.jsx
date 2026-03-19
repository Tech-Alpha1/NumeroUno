"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";

const allClients = [
  { name: "KDHCC Dental", industry: "Healthcare & Dental", services: ["Websites & SEO", "Social Media", "Google Ads"] },
  { name: "NG Dental Clinic", industry: "Healthcare & Dental", services: ["Social Media", "Google Ads"] },
  { name: "Dr. Amitha's Atharv Dental Care", industry: "Healthcare & Dental", services: ["Websites & SEO", "Social Media"] },
  { name: "Shine & Smile Multi-Speciality Dental Clinic", industry: "Healthcare & Dental", services: ["Websites & SEO", "Google Ads", "WhatsApp Funnels"] },
  { name: "EcoFit", industry: "Fitness & Wellness", services: ["Social Media", "Google Ads"] },
  { name: "FitSquat", industry: "Fitness & Wellness", services: ["Social Media", "WhatsApp Funnels"] },
  { name: "Fit24", industry: "Fitness & Wellness", services: ["Websites & SEO", "Social Media", "Google Ads"] },
  { name: "Bong Biriyani", industry: "Restaurants", services: ["Social Media", "Google Ads", "WhatsApp Funnels"] },
  { name: "Vital Years Montessori", industry: "Education", services: ["Websites & SEO", "Social Media", "Google Ads"] },
];

const industries = ["All", "Healthcare & Dental", "Fitness & Wellness", "Restaurants", "Education"];

export default function ClientPortfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const getTagColor = (ind) => {
    if (ind === "Healthcare & Dental") return "text-blue";
    if (ind === "Fitness & Wellness") return "text-[#22C55E]";
    if (ind === "Restaurants") return "text-[#F97316]";
    if (ind === "Education") return "text-[#A855F7]";
    return "text-white/50";
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = document.querySelectorAll(".client-reveal-item");
    cards.forEach((el, index) => {
      // Apply stagger
      el.style.transitionDelay = `${(index % 15) * 0.05}s`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeFilter]);

  const filteredClients = allClients.filter(c => activeFilter === "All" || c.industry === activeFilter);

  return (
    <>
      <section className="pt-32 pb-6 px-6 lg:px-12 bg-navy relative">
        <div className="absolute inset-0 pointer-events-none z-0" style={{ background: "radial-gradient(circle at top, rgba(79,110,247,0.1) 0%, #080B12 50%)" }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader
            label="Client Portfolio"
            title="Brands That Trust Us"
            titleAccent="to Drive Their Growth"
            subtitle="From dental clinics to fitness studios, restaurants to schools — real businesses growing with performance marketing, social media, and AI tools."
            center
          />
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-12 bg-navy relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveFilter(ind)}
                className={`transition-all duration-300 px-5 py-2 rounded-full text-[13px] ${
                  activeFilter === ind
                    ? "bg-blue/15 border border-blue/35 text-blue font-semibold"
                    : "bg-white/[0.04] border border-white/[0.08] text-white/50 font-medium hover:text-white/80 hover:bg-white/[0.06]"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          {/* Stats Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 py-5 mb-12 border-y border-white/5 text-[13px] text-white/35">
            <span className="font-bold text-blue tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>9 Clients</span>
            <span>·</span>
            <span className="font-bold text-blue tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>4 Industries</span>
            <span>·</span>
            <span>Websites & SEO</span>
            <span>·</span>
            <span>Social Media</span>
            <span>·</span>
            <span>Google Ads</span>
            <span>·</span>
            <span>WhatsApp Funnels</span>
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredClients.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="client-reveal-item opacity-0 translate-y-6 transition-all duration-[400ms] ease-out bg-white/[0.03] border border-white/[0.07] rounded-2xl p-[28px] hover:bg-white/[0.06] hover:border-blue/20 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.4)] flex flex-col"
              >
                <div className={`text-xs uppercase tracking-widest font-semibold ${getTagColor(client.industry)}`}>
                  {client.industry}
                </div>
                <h3 className="text-[20px] font-bold text-white tracking-tight mt-[16px]" style={{ fontFamily: "var(--font-heading)" }}>{client.name}</h3>
                <div className="text-[13px] text-white/40 mt-[4px]">{client.industry}</div>
                
                <hr className="border-white/5 my-[16px] mt-auto" />
                
                <div className="flex flex-wrap gap-2">
                  {client.services.map(svc => (
                    <span key={svc} className="text-white/50 rounded-[6px] px-[10px] py-[3px] text-[11px]" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Section */}
          <div 
            className="mt-24 rounded-2xl p-10 md:p-14 text-center max-w-4xl mx-auto"
            style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.07), rgba(59,130,246,0.02))',
              border: '1px solid rgba(59,130,246,0.12)',
            }}
          >
            <h2 className="text-3xl font-extrabold text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Your Business Could Be Next
            </h2>
            <p className="text-base text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
              Join our growing client roster. Get a free audit and see exactly how we&apos;d grow your business.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/free-audit" 
                className="flex items-center justify-center w-full sm:w-auto px-7 py-3.5 rounded-xl font-medium text-white transition-all duration-300 hover:-translate-y-[2px] bg-blue shadow-lg shadow-blue/30 hover:shadow-blue/50 no-underline gap-2"
              >
                Get Free Audit &rarr;
              </Link>
              <a 
                href="https://wa.me/919632091371" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full sm:w-auto px-7 py-3.5 rounded-xl font-medium text-white transition-all duration-300 hover:-translate-y-[2px] bg-[#22C55E] shadow-lg shadow-[#22C55E]/20 hover:shadow-[#22C55E]/40 no-underline gap-2"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
