"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Flame, ShieldCheck, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useTrialModal } from "@/context/TrialModalContext";

export function Hero() {
  const { openModal } = useTrialModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const counter1Ref = useRef<HTMLSpanElement>(null);
  const counter2Ref = useRef<HTMLSpanElement>(null);
  const counter3Ref = useRef<HTMLSpanElement>(null);
  const counter4Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (counter1Ref.current) counter1Ref.current.innerText = "4.8★";
      if (counter2Ref.current) counter2Ref.current.innerText = "608";
      if (counter3Ref.current) counter3Ref.current.innerText = "20+";
      if (counter4Ref.current) counter4Ref.current.innerText = "95%";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", {
        opacity: 0,
        y: -15,
        duration: 0.6,
      })
        .from(
          ".hero-char",
          {
            opacity: 0,
            y: 40,
            stagger: 0.04,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          subheadRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          statsRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.3"
        );

      // Numeric stat counters with GSAP
      const countUp = (
        el: HTMLSpanElement | null,
        target: number,
        suffix = ""
      ) => {
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.innerText = `${Math.floor(obj.val).toLocaleString()}${suffix}`;
          },
        });
      };

      countUp(counter1Ref.current, 4.8, "★");
      countUp(counter2Ref.current, 608, "");
      countUp(counter3Ref.current, 20, "+");
      countUp(counter4Ref.current, 95, "%");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-between pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#2D3139] overflow-hidden"
    >
      {/* Background authentic gym photography with desaturated industrial overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt="One Country Fitness Gym — Vasundhara, Ghaziabad"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center grayscale contrast-125 opacity-25"
        />
        {/* Gradients to blend seamlessly into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#16181C] via-[#16181C]/80 to-[#101215]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF5A1F]/15 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Atmospheric Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 steel-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
        {/* Eyebrow Pill with Plan Builder link */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="hero-badge inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#22252B]/90 backdrop-blur-sm border border-[#373C44] rounded-[2px]">
            <Flame className="w-4 h-4 text-[#FF5A1F] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#F2EFE9] font-bold">
              PREMIUM GYM IN VASUNDHARA
            </span>
            <span className="w-1 h-1 bg-[#6B7178] rounded-full" />
            <span className="font-mono text-[11px] text-[#9DA3AC]">
              GHAZIABAD, UP
            </span>
          </div>

          <Link
            href="/plan-builder"
            className="hero-badge inline-flex items-center gap-2 px-3 py-1 bg-[#FF5A1F]/15 hover:bg-[#FF5A1F]/25 border border-[#FF5A1F]/50 rounded-[2px] text-xs font-mono text-[#FF5A1F] transition-all group"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-bold">NEW: Custom Plan Builder</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Industrial Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tight text-[#F2EFE9] leading-[0.9] max-w-5xl mb-8"
        >
          <span className="hero-char inline-block mr-3">STRENGTH</span>
          <span className="hero-char inline-block mr-3">IS</span>
          <span className="hero-char inline-block mr-3 text-transparent bg-clip-text bg-gradient-to-r from-[#FF5A1F] to-[#FF854D] ember-text-glow">
            BUILT,
          </span>
          <br className="hidden sm:inline" />
          <span className="hero-char inline-block mr-3 text-[#6B7178]">
            NOT
          </span>
          <span className="hero-char inline-block">BORN.</span>
        </h1>

        {/* Direct Subheadline */}
        <p
          ref={subheadRef}
          className="font-body text-base sm:text-lg md:text-xl text-[#B8B2A7] max-w-2xl font-normal leading-relaxed mb-12"
        >
          Modern equipment, group classes (Yoga, Zumba, Bhangra), and trainers
          who genuinely invest in your progress. Clean facilities, a motivating
          atmosphere, and dietician support — all in the heart of Vasundhara.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-16"
        >
          <button
            onClick={() => openModal("Hero: Start Free Trial")}
            className="flex items-center justify-center gap-3 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-[#F2EFE9] font-mono text-sm uppercase tracking-wider font-bold px-8 py-4 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_30px_-5px_rgba(255,90,31,0.5)] transition-all cursor-pointer group"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <Link
            href="/plan-builder"
            className="flex items-center justify-center gap-2 bg-[#22252B] hover:bg-[#2A2D33] text-[#F2EFE9] font-mono text-sm uppercase tracking-wider font-semibold px-7 py-4 rounded-[2px] border border-[#373C44] hover:border-[#FF5A1F] transition-all group"
          >
            <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
            <span>Build Your Custom Plan</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono text-[#6B7178] px-2 sm:px-4 py-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>3-Day Pass • No Card Required</span>
          </div>
        </div>

        {/* 4 Animated Stat Counters */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-[#2D3139]"
        >
          <div className="steel-card p-5 sm:p-6 rounded-[2px] relative group hover:border-[#FF5A1F] transition-colors">
            <div className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FF5A1F] tracking-tight mb-1 flex items-baseline gap-1">
              <span ref={counter1Ref}>4.8★</span>
            </div>
            <div className="font-mono text-xs text-[#9DA3AC] uppercase tracking-wider font-semibold">
              Google Rating
            </div>
            <div className="text-[11px] text-[#6B7178] mt-1">
              608 verified reviews
            </div>
          </div>

          <div className="steel-card p-5 sm:p-6 rounded-[2px] relative group hover:border-[#FF5A1F] transition-colors">
            <div className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2EFE9] tracking-tight mb-1 flex items-baseline gap-1">
              <span ref={counter2Ref}>0</span>
              <span className="text-base text-[#F2EFE9] font-normal">REVIEWS</span>
            </div>
            <div className="font-mono text-xs text-[#9DA3AC] uppercase tracking-wider font-semibold">
              Google Reviews
            </div>
            <div className="text-[11px] text-[#6B7178] mt-1">
              Trusted by the community
            </div>
          </div>

          <div className="steel-card p-5 sm:p-6 rounded-[2px] relative group hover:border-[#FF5A1F] transition-colors">
            <div className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2EFE9] tracking-tight mb-1 flex items-baseline gap-1">
              <span ref={counter3Ref}>0</span>
            </div>
            <div className="font-mono text-xs text-[#9DA3AC] uppercase tracking-wider font-semibold">
              Weekly Classes
            </div>
            <div className="text-[11px] text-[#6B7178] mt-1">
              Yoga, Zumba, Bhangra &amp; more
            </div>
          </div>

          <div className="steel-card p-5 sm:p-6 rounded-[2px] relative group hover:border-[#FF5A1F] transition-colors">
            <div className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2EFE9] tracking-tight mb-1 flex items-baseline gap-1">
              <span ref={counter4Ref}>0</span>
            </div>
            <div className="font-mono text-xs text-[#9DA3AC] uppercase tracking-wider font-semibold">
              Member Retention
            </div>
            <div className="text-[11px] text-[#6B7178] mt-1">
              Members keep coming back
            </div>
          </div>
        </div>
      </div>

      {/* Bottom prompt link to Journey */}
      <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center text-xs font-mono text-[#6B7178] pt-8 relative z-10">
        <span className="hidden sm:inline">C2, SECTOR 14, VASUNDHARA, GHAZIABAD</span>
        <Link
          href="/journey"
          className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors mx-auto sm:mx-0"
        >
          <span>EXPLORE OUR JOURNEY</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
