"use client";

import Link from "next/link";
import { Flame, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0E1012] border-t border-[#2D3139] text-[#9DA3AC] pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2D3139]">
          {/* Brand Manifesto Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#22252B] border border-[#FF5A1F] rounded-[2px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#FF5A1F]" />
              </div>
              <span className="font-display font-black text-2xl tracking-wider text-[#F2EFE9]">
                FORGE <span className="text-[#FF5A1F]">FITNESS</span> CO.
              </span>
            </Link>

            <p className="font-body text-xs sm:text-sm text-[#B8B2A7] leading-relaxed max-w-sm">
              An industrial strength training institution dedicated to raw iron, calibrated steel, and biological truth. Strength is forged through progressive overload and uncompromising discipline.
            </p>

            <div className="flex items-center gap-3 text-xs font-mono text-[#6B7178] pt-2">
              <span className="text-[#FF5A1F]">EST. 2016</span>
              <span>•</span>
              <span>GURUGRAM NCR</span>
              <span>•</span>
              <span>8,000 SQ FT</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F2EFE9] font-bold mb-4">
              FACILITY & TRAINING
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/plan-builder" className="text-[#FF5A1F] font-bold hover:underline transition-colors flex items-center gap-1">
                  <span>Build Your Custom Plan</span>
                  <span className="text-[10px] bg-[#FF5A1F]/20 px-1 rounded">AI</span>
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-[#FF5A1F] transition-colors">
                  Our Journey
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-[#FF5A1F] transition-colors">
                  Programs & Classes
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#FF5A1F] transition-colors">
                  Membership Plans & Offers
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="hover:text-[#FF5A1F] transition-colors">
                  Coaching Staff
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-[#FF5A1F] transition-colors">
                  Lifter Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF5A1F] transition-colors">
                  Facility Location & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Policy */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F2EFE9] font-bold mb-4">
              FLOOR HOURS
            </h4>
            <ul className="space-y-2 text-xs font-mono text-[#6B7178]">
              <li>
                <span className="text-[#F2EFE9]">Mon – Fri:</span> 5:00 AM – 11:00 PM
              </li>
              <li>
                <span className="text-[#F2EFE9]">Saturday:</span> 6:00 AM – 9:00 PM
              </li>
              <li>
                <span className="text-[#F2EFE9]">Sunday:</span> 7:00 AM – 8:00 PM
              </li>
              <li className="pt-2 text-[10px] text-[#9DA3AC]">
                RFID Keyless 24/7 Member Access Available (Pro & Elite)
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Back to Top */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F2EFE9] font-bold mb-4">
              COMMUNITY
            </h4>
            <div className="flex items-center gap-3 mb-6">
              {/* Instagram SVG */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-[#1D2025] hover:bg-[#FF5A1F] hover:text-white text-[#9DA3AC] border border-[#2D3139] rounded-[2px] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube SVG */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-[#1D2025] hover:bg-[#FF5A1F] hover:text-white text-[#9DA3AC] border border-[#2D3139] rounded-[2px] flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* X / Twitter SVG */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-[#1D2025] hover:bg-[#FF5A1F] hover:text-white text-[#9DA3AC] border border-[#2D3139] rounded-[2px] flex items-center justify-center transition-colors"
                aria-label="X"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-xs font-mono text-[#9DA3AC] hover:text-[#FF5A1F] px-3 py-2 bg-[#16181C] border border-[#2D3139] hover:border-[#FF5A1F] rounded-[2px] transition-colors cursor-pointer"
            >
              <span>RETURN TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#6B7178]">
          <div>
            © 2026 Forge Fitness Co. All Rights Reserved. Independent Strength Facility, India.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#F2EFE9] transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-[#F2EFE9] transition-colors">
              Terms of Service
            </a>
            <span>•</span>
            <a href="#" className="hover:text-[#F2EFE9] transition-colors">
              Gym Etiquette & Platform Safety
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
