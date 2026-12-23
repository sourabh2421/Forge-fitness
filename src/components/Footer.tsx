"use client";

import Link from "next/link";
import { Flame, ArrowUp, MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig, telHref, whatsappLink } from "@/lib/site-config";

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
                ONE <span className="text-[#FF5A1F]">COUNTRY</span> FITNESS
              </span>
            </Link>

            <p className="font-body text-xs sm:text-sm text-[#B8B2A7] leading-relaxed max-w-sm">
              A premium fitness community in the heart of Vasundhara, Ghaziabad — offering modern equipment, energising group classes, dietician support, and trainers who genuinely care about your progress.
            </p>

            <div className="flex items-center gap-3 text-xs font-mono text-[#6B7178] pt-2">
              <span className="text-[#FF5A1F]">4.8★</span>
              <span>•</span>
              <span>608 GOOGLE REVIEWS</span>
              <span>•</span>
              <span>VASUNDHARA, GZB</span>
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
                <span className="text-[#F2EFE9]">Mon – Sat:</span> 6:00 AM – 10:00 PM
              </li>
              <li>
                <span className="text-[#F2EFE9]">Sunday:</span> 7:00 AM – 9:00 PM
              </li>
              <li className="pt-2 text-[10px] text-[#9DA3AC]">
                Opens at 6 AM daily • Last entry 30 min before close
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Back to Top */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F2EFE9] font-bold mb-4">
              COMMUNITY
            </h4>
            {/* No real social profile URLs exist in this repo, so link
                to the gym's published phone/WhatsApp instead of generic
                social homepages. Add profiles here once URLs are known. */}
            <div className="flex flex-col items-start gap-3 mb-6">
              <a
                href={whatsappLink("Hi One Country Fitness! I have a question about membership.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-[#9DA3AC] hover:text-[#FF5A1F] px-3 py-2 bg-[#16181C] border border-[#2D3139] hover:border-[#FF5A1F] rounded-[2px] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>WHATSAPP US</span>
              </a>
              <a
                href={telHref}
                className="flex items-center gap-2 text-xs font-mono text-[#9DA3AC] hover:text-[#FF5A1F] px-3 py-2 bg-[#16181C] border border-[#2D3139] hover:border-[#FF5A1F] rounded-[2px] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>CALL {siteConfig.phoneDisplay}</span>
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
            © 2026 One Country Fitness. All Rights Reserved. Vasundhara, Ghaziabad, UP.
          </div>
        </div>
      </div>
    </footer>
  );
}
