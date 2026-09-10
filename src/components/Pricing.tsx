"use client";

import { useState, useEffect, useRef } from "react";
import { Check, Flame, Shield, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTrialModal } from "@/context/TrialModalContext";

export function Pricing() {
  const { openModal } = useTrialModal();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      name: "STARTER",
      tagline: "Full Gym Access at an Unbeatable Price",
      monthlyPrice: 1250,
      annualPrice: 999,
      isPopular: false,
      description:
        "Our special introductory offer — get complete access to modern equipment and a motivating, well-maintained facility at just ₹1,250/month.",
      features: [
        "Full access to free weights and cardio machines",
        "Clean, well-maintained facility with energising atmosphere",
        "Access to all cardio and strength equipment",
        "Locker room facilities",
        "1 free group class trial (Yoga, Zumba, or Bhangra)",
        "Knowledgeable floor staff always on hand",
      ],
      ctaText: "Join at ₹1,250",
    },
    {
      name: "PREMIUM",
      tagline: "Unlimited Classes & Dietician Support",
      monthlyPrice: 2499,
      annualPrice: 1999,
      isPopular: true,
      popularBadge: "MOST POPULAR",
      description:
        "Our flagship membership. Full gym access plus unlimited group classes and in-house dietician support to fuel your transformation.",
      features: [
        "Everything in Starter membership",
        "UNLIMITED group classes — Yoga, Zumba, Bhangra & Functional Training",
        "1 Dietician consultation per month (personalised nutrition plan)",
        "Trainer-guided session once a month",
        "Priority class bookings",
        "Access to all new class formats as they launch",
        "2 Free guest passes per month",
      ],
      ctaText: "Claim Premium Membership",
    },
    {
      name: "ELITE",
      tagline: "Personal Training & Complete Athlete Care",
      monthlyPrice: 3999,
      annualPrice: 3199,
      isPopular: false,
      description:
        "Complete fitness management with dedicated personal training, weekly dietician check-ins, and priority access to everything One Country Fitness offers.",
      features: [
        "Everything in Premium membership",
        "4 dedicated personal training sessions per month",
        "Weekly dietician check-in & nutrition tracking",
        "Custom workout plan designed by your personal trainer",
        "Priority locker & reserved equipment access during peak hours",
        "Direct WhatsApp access to your assigned trainer",
        "Unlimited guest passes for workout partners",
      ],
      ctaText: "Apply For Elite",
    },
  ];

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#16181C] border-b border-[#2D3139] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow and Headline */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
              MEMBERSHIP PLANS
            </span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9] mb-4">
            INVEST IN <span className="text-[#FF5A1F]">PURE STRENGTH</span>
          </h2>
          <p className="font-body text-base text-[#9DA3AC] max-w-xl mx-auto mb-8 leading-relaxed">
            Simple, transparent Indian pricing. No hidden sign-up fees, no lock-in contracts, and no annual maintenance surcharges.
          </p>

          {/* Billing Cycle Toggle (Monthly vs Annual in INR) */}
          <div className="inline-flex items-center bg-[#1D2025] p-1 rounded-[2px] border border-[#2D3139]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-[2px] transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#2A2D33] text-[#F2EFE9] shadow-sm border border-[#373C44]"
                  : "text-[#9DA3AC] hover:text-[#F2EFE9]"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-[2px] transition-all cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-[#FF5A1F] text-white shadow-[0_0_15px_-2px_rgba(255,90,31,0.5)]"
                  : "text-[#9DA3AC] hover:text-[#F2EFE9]"
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 bg-black/40 text-[#F2EFE9] text-[10px] rounded font-bold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards in ₹ INR */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => {
            const price =
              billingCycle === "monthly" ? tier.monthlyPrice : tier.annualPrice;
            const savings = (tier.monthlyPrice - tier.annualPrice) * 12;

            return (
              <div
                key={tier.name}
                className={`pricing-card rounded-[2px] p-7 sm:p-9 flex flex-col justify-between relative transition-all duration-300 ${
                  tier.isPopular
                    ? "bg-[#22252B] border-2 border-[#FF5A1F] shadow-[0_0_35px_-5px_rgba(255,90,31,0.35)] lg:-translate-y-2"
                    : "steel-card hover:border-[#444A56]"
                }`}
              >
                {/* Popular Pill */}
                {tier.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF5A1F] text-[#F2EFE9] font-mono text-[11px] font-bold uppercase tracking-widest px-4 py-1 rounded-[2px] shadow-md flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{tier.popularBadge}</span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      {tier.name}
                    </h3>
                    <span className="font-mono text-xs text-[#9DA3AC] uppercase">
                      TIER 0{tiers.indexOf(tier) + 1}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[#FF5A1F] font-semibold mb-6">
                    {tier.tagline}
                  </p>

                  {/* Price Tag in Space Mono: ₹X,XXX format */}
                  <div className="mb-6 pb-6 border-b border-[#2D3139]">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-2xl text-[#9DA3AC]">₹</span>
                      <span className="font-mono font-black text-5xl sm:text-6xl text-[#F2EFE9] tracking-tighter">
                        {price.toLocaleString("en-IN")}
                      </span>
                      <span className="font-mono text-xs text-[#6B7178] uppercase">
                        / month
                      </span>
                    </div>
                    {billingCycle === "annual" && (
                      <span className="font-mono text-[11px] text-[#22C55E] block mt-1.5 font-bold">
                        Billed annually (₹{(price * 12).toLocaleString("en-IN")}/yr) • Save ₹{savings.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <p className="font-body text-sm text-[#B8B2A7] leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  {/* Checklist */}
                  <div className="space-y-3 mb-8">
                    <div className="font-mono text-xs uppercase tracking-wider text-[#9DA3AC] font-bold">
                      INCLUDED IN MEMBERSHIP:
                    </div>
                    {tier.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F2EFE9]">
                        <div className="w-4 h-4 rounded-[2px] bg-[#16181C] border border-[#373C44] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#FF5A1F]" />
                        </div>
                        <span className="leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div>
                  <button
                    onClick={() => openModal(`Membership: ${tier.name} Plan (₹${price.toLocaleString("en-IN")})`)}
                    className={`w-full py-4 rounded-[2px] font-mono text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      tier.isPopular
                        ? "bg-[#FF5A1F] hover:bg-[#E04812] text-white shadow-[0_0_20px_-3px_rgba(255,90,31,0.6)]"
                        : "bg-[#2A2D33] hover:bg-[#343840] text-[#F2EFE9] border border-[#373C44]"
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center font-mono text-[10px] text-[#6B7178] mt-2.5">
                    No initiation fees • 30-day cancellation notice
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-16 p-6 sm:p-8 steel-card rounded-[2px] border border-[#2D3139] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Shield className="w-7 h-7 text-[#FF5A1F] flex-shrink-0" />
            <div>
              <div className="font-mono text-xs uppercase tracking-wider font-bold text-[#F2EFE9]">
                14-DAY FULL REFUND SATISFACTION GUARANTEE
              </div>
              <div className="font-body text-xs text-[#9DA3AC] mt-0.5">
                If One Country Fitness does not exceed your fitness expectations in the first two weeks, we will refund 100% of your membership fee.
              </div>
            </div>
          </div>
          <button
            onClick={() => openModal("14-Day Guarantee Free Pass")}
            className="whitespace-nowrap px-5 py-2.5 bg-[#22252B] hover:bg-[#2A2D33] text-[#FF5A1F] font-mono text-xs uppercase font-bold border border-[#FF5A1F]/40 rounded-[2px] cursor-pointer"
          >
            Start with Free Pass Instead
          </button>
        </div>
      </div>
    </section>
  );
}
