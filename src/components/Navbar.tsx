"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Flame, ArrowRight, Sparkles } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openModal } = useTrialModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Journey", href: "/journey" },
    { name: "Programs", href: "/programs" },
    { name: "Build Plan", href: "/plan-builder" },
    { name: "Pricing", href: "/pricing" },
    { name: "Coaches", href: "/trainers" },
    { name: "Stories", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-9 sm:top-10 left-0 right-0 z-40 w-full px-6 sm:px-10 lg:px-16 transition-all duration-200 box-border ${
        isScrolled
          ? "bg-[#16181C]/95 backdrop-blur-md py-4 border-b border-[#2D3139] shadow-xl"
          : "bg-[#16181C]/80 backdrop-blur-sm py-5 sm:py-6 border-b border-[#2D3139]/40"
      }`}
    >
      <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between gap-6 lg:gap-8 box-border">
        {/* Zone 1: Logo & Brand Name */}
        <Link
          href="/"
          className="flex items-center gap-3.5 group focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] rounded flex-shrink-0"
        >
          <div className="w-10 h-10 bg-[#22252B] border border-[#373C44] rounded-[2px] flex items-center justify-center group-hover:border-[#FF5A1F] transition-colors relative overflow-hidden flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A1F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Flame className="w-5 h-5 text-[#FF5A1F] relative z-10 transform group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <span className="font-display font-black text-2xl sm:text-[26px] tracking-wider text-[#F2EFE9] block leading-none">
              ONE <span className="text-[#FF5A1F]">COUNTRY</span> FITNESS
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#6B7178] block mt-1">
              VASUNDHARA • GHAZIABAD
            </span>
          </div>
        </Link>

        {/* Zone 2: Navigation Links (Desktop: >= xl only) */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 flex-shrink-0">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            const isPlanBuilder = link.href === "/plan-builder";

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-wider font-mono transition-colors relative px-2.5 py-2 rounded-[2px] focus:outline-none ${
                  isActive
                    ? "text-[#FF5A1F] font-bold after:content-[''] after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-[#FF5A1F]"
                    : isPlanBuilder
                    ? "text-[#FF5A1F] hover:text-white bg-[#FF5A1F]/10 hover:bg-[#FF5A1F]/20 border border-[#FF5A1F]/40"
                    : "text-[#9DA3AC] hover:text-[#F2EFE9] hover:bg-[#22252B]/40"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Desktop Utility Area (>= xl only — status pill + CTA button) */}
        <div className="hidden xl:flex items-center gap-4 lg:gap-5 flex-shrink-0">
          <div className="hidden 2xl:flex items-center gap-2 px-3 py-1.5 bg-[#1D2025] border border-[#2D3139] rounded-[2px] text-[11px] font-mono text-[#9DA3AC]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>OPEN • 6:00 AM – 10:00 PM</span>
          </div>

          <button
            onClick={() => openModal("Navbar: Free Trial")}
            className="flex items-center gap-2.5 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-[#F2EFE9] font-mono text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_15px_-2px_rgba(255,90,31,0.4)] transition-all cursor-pointer"
          >
            <span>Free Trial Pass</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile / Tablet Controls (< xl only) */}
        <div className="flex xl:hidden items-center gap-3 flex-shrink-0">
          <Link
            href="/plan-builder"
            className="hidden sm:flex items-center gap-1.5 bg-[#22252B] border border-[#FF5A1F]/60 text-[#FF5A1F] text-xs font-mono font-bold uppercase px-3 py-2 rounded-[2px]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Build Plan</span>
          </Link>

          <button
            onClick={() => openModal("Header Button: Free Trial")}
            className="hidden sm:flex items-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] text-white text-xs font-mono font-bold uppercase px-4 py-2 rounded-[2px] transition-all"
          >
            <span>Free Pass</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => openModal("Mobile Header: Free Trial")}
            className="sm:hidden bg-[#FF5A1F] text-white text-[11px] font-mono font-bold uppercase px-3 py-2 rounded-[2px]"
          >
            Free Pass
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-[#9DA3AC] hover:text-[#F2EFE9] bg-[#22252B] border border-[#2D3139] rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#16181C] border-b border-[#2D3139] px-6 sm:px-10 pt-5 pb-7 mt-3 space-y-4 animate-in slide-in-from-top-4 duration-200 shadow-2xl">
          <div className="flex items-center gap-2 px-3.5 py-2 bg-[#1D2025] border border-[#2D3139] rounded-[2px] text-xs font-mono text-[#9DA3AC] mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>OPEN NOW • 6:00 AM – 10:00 PM</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              const isPlanBuilder = link.href === "/plan-builder";

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-xs uppercase font-mono tracking-wider rounded-[2px] border transition-colors text-center ${
                    isActive
                      ? "bg-[#22252B] border-[#FF5A1F] text-[#FF5A1F] font-bold"
                      : isPlanBuilder
                      ? "bg-[#FF5A1F]/15 border-[#FF5A1F] text-[#FF5A1F] font-bold"
                      : "bg-[#1D2025] border-[#2D3139] text-[#F2EFE9] hover:border-[#444A56]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openModal("Mobile Drawer: 3-Day Pass");
            }}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] text-[#F2EFE9] font-mono text-xs uppercase tracking-wider font-bold py-3.5 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_15px_-2px_rgba(255,90,31,0.4)] cursor-pointer"
          >
            <span>Claim 3-Day Free Pass</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
