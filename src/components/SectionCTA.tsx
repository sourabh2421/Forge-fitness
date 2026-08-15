"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";

interface SectionCTAProps {
  /** Headline shown in the CTA block. Defaults to generic copy. */
  headline?: string;
  /** Sub-copy beneath the headline. */
  subline?: string;
  /** Source label passed to openModal for analytics. */
  source: string;
  /** Whether to show the "Build Your Plan" secondary CTA */
  showPlanBuilder?: boolean;
  /** Whether to show the "View Membership Plans" secondary CTA */
  showPricing?: boolean;
}

/**
 * SectionCTA
 * ──────────
 * Standardised closing CTA block appended to pages that have no
 * native full-width CTA at their end.
 *
 * Primary action: "Start Your Free Trial" → opens FreeTrialModal
 * Secondary actions (optional): View Plans | Build Your Plan
 */
export function SectionCTA({
  headline = "YOUR FIRST SESSION IS ON US.",
  subline = "3-day complimentary access — no card required. Walk in, lift heavy, and decide with confidence.",
  source,
  showPlanBuilder = false,
  showPricing = false,
}: SectionCTAProps) {
  const { openModal } = useTrialModal();

  return (
    <section className="py-16 sm:py-24 bg-[#101215] border-t border-[#2D3139] relative overflow-hidden">
      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#FF5A1F]/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 steel-grid-pattern opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#FF5A1F]/40 rounded-[2px] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
            FREE TRIAL • NO COMMITMENT
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-[#F2EFE9] leading-none mb-4">
          {headline}
        </h2>

        {/* Subline */}
        <p className="font-body text-sm sm:text-base text-[#9DA3AC] max-w-xl mx-auto leading-relaxed mb-10">
          {subline}
        </p>

        {/* Reassurance badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs font-mono text-[#6B7178]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>No card required</span>
          </div>
          <span className="text-[#2D3139]">|</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>3 full days of access</span>
          </div>
          <span className="text-[#2D3139]">|</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>14-day money-back guarantee if you join</span>
          </div>
        </div>

        {/* CTA Stack */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* PRIMARY */}
          <button
            onClick={() => openModal(source)}
            className="
              w-full sm:w-auto flex items-center justify-center gap-3
              bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98]
              text-white font-mono text-sm uppercase tracking-wider font-bold
              px-8 py-4 rounded-[2px]
              border border-[#FF5A1F]
              shadow-[0_0_30px_-5px_rgba(255,90,31,0.5)]
              transition-all duration-200 cursor-pointer group
              min-h-[52px]
            "
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* SECONDARY: View Plans */}
          {showPricing && (
            <Link
              href="/pricing"
              className="
                w-full sm:w-auto flex items-center justify-center gap-2
                text-[#9DA3AC] hover:text-[#F2EFE9]
                font-mono text-xs uppercase tracking-wider font-semibold
                px-6 py-3.5 rounded-[2px]
                border border-[#2D3139] hover:border-[#373C44]
                bg-[#1D2025] hover:bg-[#22252B]
                transition-all duration-200
                min-h-[52px]
              "
            >
              <span>View Membership Plans</span>
            </Link>
          )}

          {/* SECONDARY: Build Plan */}
          {showPlanBuilder && (
            <Link
              href="/plan-builder"
              className="
                w-full sm:w-auto flex items-center justify-center gap-2
                text-[#9DA3AC] hover:text-[#FF5A1F]
                font-mono text-xs uppercase tracking-wider font-semibold
                px-6 py-3.5 rounded-[2px]
                border border-[#2D3139] hover:border-[#FF5A1F]/40
                bg-[#1D2025] hover:bg-[#22252B]
                transition-all duration-200
                min-h-[52px]
              "
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span>Build Your Plan First</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * MidPageCTAStrip
 * ───────────────
 * Slim horizontal CTA break used mid-page on long browsing pages
 * like /programs and /trainers, after the first half of content.
 * Visually subordinate — compact height, ghost left side, ember button right.
 */
export function MidPageCTAStrip({ source }: { source: string }) {
  const { openModal } = useTrialModal();

  return (
    <div className="my-12 py-6 px-6 sm:px-10 bg-[#1D2025] border border-[#2D3139] border-l-4 border-l-[#FF5A1F] rounded-[2px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
          Ready to step on the platform?
        </div>
        <div className="font-body text-sm text-[#B8B2A7]">
          Claim your 3-day complimentary pass — no card, no contract, no obligation.
        </div>
      </div>
      <button
        onClick={() => openModal(source)}
        className="
          flex-shrink-0 flex items-center gap-2.5
          bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.97]
          text-white font-mono text-xs uppercase tracking-wider font-bold
          px-6 py-3 rounded-[2px]
          border border-[#FF5A1F]
          shadow-[0_0_16px_-4px_rgba(255,90,31,0.5)]
          transition-all duration-200 cursor-pointer group
          min-h-[44px]
        "
      >
        <span>Start Your Free Trial</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}
