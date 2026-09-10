"use client";

import { useState, useEffect, useCallback } from "react";
import { ArrowRight, PhoneCall } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";

/**
 * StickyTrialCTA
 * ──────────────
 * Desktop: Floating bottom-right ember beacon.
 *   - Hidden while the hero section is in view (first 90vh).
 *   - Appears with a fade once the user scrolls past the hero.
 *
 * Mobile: Full-width fixed bottom bar, always present.
 *   - Contains a large "Start Your Free Trial" tap target (min-h-[52px]).
 *   - Contains a secondary WhatsApp/Call icon button.
 *   - Temporarily hides while a text input is focused (keyboard open) to
 *     prevent it covering the /contact form's inputs.
 *   - Uses dvh-safe positioning: bottom-0 with padding-bottom for
 *     mobile safe-area (env(safe-area-inset-bottom)).
 *
 * Respects prefers-reduced-motion: transitions are instant when enabled.
 */
export function StickyTrialCTA() {
  const { openModal } = useTrialModal();

  // Whether the user has scrolled past the hero (~90vh)
  const [pastHero, setPastHero] = useState(false);

  // Whether a form input is focused (keyboard open on mobile)
  const [inputFocused, setInputFocused] = useState(false);

  const handleScroll = useCallback(() => {
    // Hide beacon while the hero is still visible (first 80% of viewport height)
    const threshold = window.innerHeight * 0.8;
    setPastHero(window.scrollY > threshold);
  }, []);

  useEffect(() => {
    // Set initial value on mount + subscribe to scroll events
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reading scroll position on mount is intentional
  }, [handleScroll]);

  useEffect(() => {
    const handleFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setInputFocused(true);
      }
    };
    const handleFocusOut = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        // Slight delay so the bar doesn't flash back immediately on next-focus
        setTimeout(() => setInputFocused(false), 150);
      }
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  return (
    <>
      {/*
        ── DESKTOP: Floating Bottom-Right Ember Beacon ──
        Visible only at ≥ md breakpoint.
        Fades in after the hero scrolls out of view.
      */}
      <div
        aria-hidden={!pastHero}
        className={`
          hidden md:flex
          fixed bottom-8 right-8 z-50
          flex-col items-end gap-2
          motion-reduce:transition-none
          transition-all duration-300
          ${pastHero
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
          }
        `}
      >
        <button
          onClick={() => openModal("Floating CTA: Start Free Trial")}
          aria-label="Start Your Free Trial"
          className="
            flex items-center gap-2.5
            bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.97]
            text-white font-mono text-xs uppercase tracking-wider font-bold
            px-5 py-3.5 rounded-[2px]
            border border-[#FF5A1F]
            shadow-[0_8px_32px_-4px_rgba(255,90,31,0.55)]
            transition-all duration-200
            cursor-pointer
            group
          "
        >
          <span>Start Your Free Trial</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Secondary ghost: Call */}
        <a
          href="tel:+919958881636"
          aria-label="Call One Country Fitness"
          className="
            flex items-center gap-2
            bg-[#1D2025]/90 hover:bg-[#22252B]
            text-[#9DA3AC] hover:text-[#F2EFE9]
            font-mono text-[10px] uppercase tracking-wider
            px-3.5 py-2 rounded-[2px]
            border border-[#2D3139] hover:border-[#FF5A1F]/50
            backdrop-blur-sm
            transition-all duration-200
          "
        >
          <PhoneCall className="w-3 h-3 text-[#FF5A1F]" />
          <span>Call Now</span>
        </a>
      </div>

      {/*
        ── MOBILE: Full-Width Pinned Bottom Bar ──
        Always visible on < md, hides when form inputs are focused.
        Uses safe-area-inset-bottom for notched devices.
        min-h of inner button ensures ≥ 44px tap target per WCAG.
      */}
      <div
        aria-hidden={inputFocused}
        className={`
          md:hidden
          fixed bottom-0 left-0 right-0 z-50
          motion-reduce:transition-none
          transition-transform duration-300
          ${inputFocused ? "translate-y-full" : "translate-y-0"}
        `}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="
          flex items-stretch
          bg-[#16181C]/97 backdrop-blur-md
          border-t border-[#2D3139]
          shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.6)]
          px-4 py-3
          gap-3
        ">
          {/* Primary CTA — "Start Your Free Trial" */}
          <button
            onClick={() => openModal("Mobile Bottom Bar: Start Free Trial")}
            className="
              flex-1 flex items-center justify-center gap-2.5
              bg-[#FF5A1F] hover:bg-[#E04812] active:bg-[#C83E0A]
              text-white font-mono text-sm uppercase tracking-wider font-bold
              min-h-[52px] px-4 rounded-[2px]
              border border-[#FF5A1F]
              shadow-[0_0_20px_-4px_rgba(255,90,31,0.5)]
              transition-colors duration-150
              cursor-pointer
            "
            aria-label="Start Your Free Trial"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-4 h-4 flex-shrink-0" />
          </button>

          {/* Secondary: WhatsApp / Call icon button */}
          <a
            href="tel:+919958881636"
            aria-label="Call One Country Fitness"
            className="
              flex items-center justify-center
              min-h-[52px] w-14 flex-shrink-0 rounded-[2px]
              bg-[#22252B] hover:bg-[#2A2D33]
              border border-[#373C44] hover:border-[#FF5A1F]/50
              text-[#9DA3AC] hover:text-[#FF5A1F]
              transition-colors duration-150
            "
          >
            <PhoneCall className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/*
        ── Mobile Spacer ──
        Prevents page content from being hidden behind the bottom bar.
        Only rendered on < md; sized to match the bar height + safe-area.
      */}
      <div
        className="md:hidden h-[76px] flex-shrink-0"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        aria-hidden="true"
      />
    </>
  );
}
