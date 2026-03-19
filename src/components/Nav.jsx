"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/clients", label: "Clients" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const dropdownItems = [
  {
    icon: "🌐",
    title: "Website Development",
    description: "From ₹10,000 one-time",
    href: "/services/website-development"
  },
  {
    icon: "📱",
    title: "Website + Social Media",
    description: "From ₹15,000/month",
    href: "/services/website-social-media"
  },
  {
    icon: "🚀",
    title: "Digital Business Launch",
    description: "From ₹40,000 / 3 months",
    href: "/services/digital-business-launch"
  }
];

export default function Nav() {
 const pathname = usePathname();
 const [scrolled, setScrolled] = useState(false);
 const [mobileOpen, setMobileOpen] = useState(false);
 const [dropdownOpen, setDropdownOpen] = useState(false);
 const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

 const isActive = (href) =>
 href === "/" ? pathname === "/" : pathname.startsWith(href);

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 60);
 window.addEventListener("scroll", onScroll);
 return () => window.removeEventListener("scroll", onScroll);
 }, []);

 useEffect(() => {
  if (mobileOpen) {
  document.body.style.overflow = "hidden";
  } else {
  document.body.style.overflow = "";
  }
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".services-nav-item")) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [dropdownOpen]);

 return (
 <>
 <nav
 className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 ${
 scrolled
 ? "bg-navy/92 backdrop-blur-[20px] py-3.5 px-6 lg:px-12 border-b border-blue-500/[0.08]"
 : "py-5 px-6 lg:px-12"
 }`}
 >
 <Link
 href="/"
 className="flex items-center"
 >
 <Image 
   id="navbar-logo"
   src="/logo.png" 
   alt="Numero Uno Marketing" 
   width={220} 
   height={55} 
   className="h-14 w-auto object-contain"
   priority
 />
 </Link>

  {/* Desktop links */}
  <div className="hidden lg:flex items-center gap-9">
    {navLinks.map((link) => (
      <div 
        key={link.href} 
        className="relative services-nav-item h-full flex items-center"
        onMouseEnter={() => link.hasDropdown && setDropdownOpen(true)}
        onMouseLeave={() => link.hasDropdown && setDropdownOpen(false)}
      >
        <Link
          href={link.href}
          className={`nav-link text-sm transition-colors no-underline relative flex items-center gap-1 ${
            isActive(link.href)
              ? "font-semibold py-1"
              : "text-white/70 hover:text-white py-1"
          }`}
          style={isActive(link.href) ? { color: "#4F6EF7" } : {}}
        >
          {link.label}
          {link.hasDropdown && (
            <ChevronDown 
              size={10} 
              className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              style={{ color: "rgba(255,255,255,0.4)" }}
            />
          )}
          {isActive(link.href) && (
            <span className="absolute -bottom-1 left-0 right-0 h-[2px]" style={{ backgroundColor: "#4F6EF7" }} />
          )}
        </Link>

        {/* Dropdown Menu */}
        {link.hasDropdown && dropdownOpen && (
          <div 
            className="absolute top-full left-1/2 -translate-x-1/2 w-[280px] p-2 bg-[#0D1117] border border-white/[0.08] rounded-[14px] shadow-[0_20px_48px_rgba(0,0,0,0.5),0_0_0_1px_rgba(59,130,246,0.08)] z-[200] animate-in fade-in slide-in-from-top-2 duration-200"
          >
            {dropdownItems.map((item, idx) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-[14px] p-[12px_14px] rounded-[10px] no-underline group hover:bg-blue/8 transition-colors"
                  onClick={() => setDropdownOpen(false)}
                >
                  <div className="w-[38px] h-[38px] rounded-[9px] bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-[17px] shrink-0 group-hover:bg-blue/10 group-hover:border-blue/20 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white/85 mb-[2px]" style={{ fontFamily: "var(--font-heading)" }}>
                      {item.title}
                    </div>
                    <div className="text-[12px] text-white/35 font-normal" style={{ fontFamily: "var(--font-body)" }}>
                      {item.description}
                    </div>
                  </div>
                </Link>
                {idx !== dropdownItems.length - 1 && (
                  <div className="h-px bg-white/[0.04] my-[2px]" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    ))}
 <Link
 href="/free-audit"
 className="inline-flex items-center gap-2 text-white text-[13px] px-5 py-2.5 rounded-lg transition-transform hover:-translate-y-0.5 shadow-lg no-underline"
 style={{ backgroundColor: "#4F6EF7", boxShadow: "0 4px 14px rgba(79, 110, 247, 0.25)" }}
 >
 Free Audit
 <ArrowRight size={14} />
 </Link>
 </div>

 {/* Mobile hamburger */}
 <button
 onClick={() => setMobileOpen(true)}
 className="lg:hidden text-white p-1"
 aria-label="Open menu"
 >
 <Menu size={24} />
 </button>
 </nav>

 {/* Mobile menu — full viewport overlay */}
 {mobileOpen && (
 <div className="fixed inset-0 z-[200] w-full h-full bg-navy/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8">
 <button
 onClick={() => setMobileOpen(false)}
 className="absolute top-6 right-6 text-white"
 aria-label="Close menu"
 >
 <X size={28} />
 </button>
        {navLinks.map((link) => {
          const active = isActive(link.href);
          if (link.hasDropdown) {
            return (
              <div key={link.href} className="w-full flex flex-col items-center">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className={`text-2xl card-h3 no-underline transition-colors flex items-center gap-3 bg-transparent border-none outline-none ${
                    active ? "text-white" : "text-white/70"
                  }`}
                  style={active ? { color: "#4F6EF7" } : {}}
                >
                  {active && <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#4F6EF7" }} />}
                  {link.label}
                  <ChevronDown 
                    size={20} 
                    className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="flex flex-col gap-4 mt-4 pl-6 w-full items-center">
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setMobileServicesOpen(false);
                        }}
                        className="text-xl text-white/60 no-underline flex items-center gap-3 py-1 font-medium"
                      >
                        <span className="text-lg">{item.icon}</span>
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-2xl card-h3 no-underline transition-colors flex items-center gap-3 ${
                active ? "text-white" : "text-white/70"
              }`}
              style={active ? { color: "#4F6EF7" } : {}}
            >
              {active && (
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#4F6EF7" }} />
              )}
              {link.label}
            </Link>
          );
        })}
 <Link
 href="/free-audit"
 onClick={() => setMobileOpen(false)}
 className=" text-2xl card-h3 no-underline"
 style={{ color: "#4F6EF7" }}
 >
 Get Free Audit
 </Link>
 </div>
 )}
 </>
 );
}
