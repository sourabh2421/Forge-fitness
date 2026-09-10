"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Flame, Clock, ArrowRight } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";

interface CurrentOffersProps {
  isTeaser?: boolean;
}

export function CurrentOffers({ isTeaser = false }: CurrentOffersProps) {
  const { openModal } = useTrialModal();

  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 32,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const offers = [
    {
      id: "special-monthly",
      badge: "LIMITED TIME OFFER",
      title: "Premium Membership at ₹1,250/Month",
      expiry: "Valid for new joiners only • Limited spots",
      highlight: "₹1,250 / MO",
      desc: "Get full access to all premium facilities — free weights, cardio machines, and group classes (Yoga, Zumba, Bhangra, functional training) — at our special introductory rate. Includes dietician support and expert trainer guidance.",
      cta: "Claim This Offer",
    },
    {
      id: "bring-a-friend",
      badge: "REFER & SAVE",
      title: "Bring a Friend, Both Save 10%",
      expiry: "Ongoing promotion",
      highlight: "SAVE 10% EACH",
      desc: "Working out with a friend keeps you accountable. Refer someone to One Country Fitness and both of you enjoy 10% off your monthly membership — together from day one.",
      cta: "Claim Partner Deal",
    },
    {
      id: "dietician-bundle",
      badge: "HEALTH + FITNESS",
      title: "Membership + Dietician Consultation Bundle",
      expiry: "Available with any membership plan",
      highlight: "BUNDLED VALUE",
      desc: "Pair your gym membership with personalised dietician support at a bundled price. Get a customised nutrition plan aligned with your fitness goals, designed by our in-house dietician.",
      cta: "Enquire Now",
    },
  ];

  const displayedOffers = isTeaser ? offers.slice(0, 2) : offers;

  return (
    <section
      id="offers"
      className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-br from-[#8C2F1B] via-[#45160C] to-[#16181C] border-y border-[#FF5A1F]/30"
    >
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF5A1F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FF5A1F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 knurl-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Live Urgency Ticker */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-14 pb-8 border-b border-white/10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-black/40 border border-[#FF5A1F]/60 rounded-[2px] mb-3">
              <Flame className="w-4 h-4 text-[#FF5A1F] animate-bounce" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#F2EFE9] font-bold">
                LIMITED-CAPACITY INCENTIVES
              </span>
            </div>

            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9] leading-[0.95]">
              CURRENT OFFERS & <span className="text-[#FF5A1F]">INCENTIVES</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-[#F2EFE9]/80 mt-2">
              We protect our coach-to-lifter ratio strictly. The following seasonal offers are capped to maintain floor quality.
            </p>
          </div>

          {/* Live Ticker */}
          <div className="bg-black/50 backdrop-blur-md p-5 rounded-[2px] border border-[#FF5A1F]/40 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
            <div className="flex items-center gap-2 text-[#FF5A1F]">
              <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: "8s" }} />
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                OFFER WINDOW CLOSES IN:
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-black text-[#F2EFE9]">
              <div className="bg-[#16181C] px-2.5 py-1 rounded-[2px] border border-white/10 text-center min-w-[48px]">
                {String(timeLeft.days).padStart(2, "0")}
                <span className="block text-[8px] text-[#9DA3AC] font-normal">DAYS</span>
              </div>
              <span className="text-[#FF5A1F]">:</span>
              <div className="bg-[#16181C] px-2.5 py-1 rounded-[2px] border border-white/10 text-center min-w-[48px]">
                {String(timeLeft.hours).padStart(2, "0")}
                <span className="block text-[8px] text-[#9DA3AC] font-normal">HRS</span>
              </div>
              <span className="text-[#FF5A1F]">:</span>
              <div className="bg-[#16181C] px-2.5 py-1 rounded-[2px] border border-white/10 text-center min-w-[48px]">
                {String(timeLeft.minutes).padStart(2, "0")}
                <span className="block text-[8px] text-[#9DA3AC] font-normal">MIN</span>
              </div>
              <span className="text-[#FF5A1F]">:</span>
              <div className="bg-[#16181C] px-2.5 py-1 rounded-[2px] border border-[#FF5A1F]/50 text-[#FF5A1F] text-center min-w-[48px]">
                {String(timeLeft.seconds).padStart(2, "0")}
                <span className="block text-[8px] text-[#FF5A1F] font-normal">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Offer Cards in ₹ INR */}
        <div className={`grid grid-cols-1 ${isTeaser ? "md:grid-cols-2" : "md:grid-cols-3"} gap-6`}>
          {displayedOffers.map((off) => (
            <div
              key={off.id}
              className="bg-[#16181C]/90 backdrop-blur-md p-6 sm:p-8 rounded-[2px] border border-white/15 hover:border-[#FF5A1F] transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF5A1F] bg-black/40 px-2 py-0.5 border border-[#FF5A1F]/30 rounded-[2px]">
                    {off.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#F2EFE9] bg-[#FF5A1F] px-2 py-0.5 rounded-[2px]">
                    {off.highlight}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F2EFE9] mb-2 group-hover:text-[#FF5A1F] transition-colors">
                  {off.title}
                </h3>

                <p className="font-body text-xs sm:text-sm text-[#B8B2A7] leading-relaxed mb-4">
                  {off.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="font-mono text-[11px] text-[#FF5A1F] mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping" />
                  <span>{off.expiry}</span>
                </div>

                <button
                  onClick={() => openModal(`Offer: ${off.title}`)}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] text-white font-mono text-xs uppercase tracking-wider font-bold py-3.5 rounded-[2px] transition-all shadow-lg cursor-pointer"
                >
                  <span>{off.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Teaser link if on home */}
        {isTeaser && (
          <div className="mt-10 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F2EFE9] hover:text-[#FF5A1F] transition-colors"
            >
              <span>View All Pricing Tiers & Limited Offers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
