"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Quote, ChevronLeft, ChevronRight, Dumbbell, ArrowRight } from "lucide-react";

interface TestimonialsProps {
  isTeaser?: boolean;
}

export function Testimonials({ isTeaser = false }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Arjun Singhania",
      tenure: "Member since 2019",
      profession: "Software Architect, Bengaluru",
      prHighlight: "Squat PR: 200 KG (Started at 100 KG)",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
      quote:
        "I spent 6 years wandering around commercial big-box gyms making zero progress. In 18 months at Forge under Vikram's programming, I doubled my squat and fixed 4 years of chronic lower back stiffness.",
    },
    {
      name: "Dr. Meera Nambiar",
      tenure: "Member since 2021",
      profession: "Trauma Surgeon, Mumbai",
      prHighlight: "Clean & Jerk: 85 KG",
      imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop",
      quote:
        "My hospital shifts are high-stress. 6:00 AM at Forge is my sanctuary. The culture here isn't loud music and vanity selfies — it's serious lifters holding each other to honest form and genuine encouragement.",
    },
    {
      name: "Captain Karan Johal",
      tenure: "Member since 2017",
      profession: "Commercial Pilot & Tactical Athlete, Delhi NCR",
      prHighlight: "Deadlift PR: 255 KG",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      quote:
        "When you're demanding peak focus under fatigue, functional strength isn't aesthetic — it's absolute resilience. The coaches here program with brutal efficiency and deep biomechanical care.",
    },
    {
      name: "Rhea Sundaram",
      tenure: "Member since 2022",
      profession: "Structural Design Engineer, Hyderabad",
      prHighlight: "1st National Powerlifting Championship Podium",
      imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop",
      quote:
        "As a woman walking into a heavy iron gym, you often expect intimidation. The reality at Forge was the exact opposite: zero condescension, world-class coaching, and instant brotherhood and sisterhood on the platform.",
    },
  ];

  const displayedList = isTeaser ? testimonials.slice(0, 2) : testimonials;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? displayedList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === displayedList.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-[#101215] border-b border-[#2D3139] relative overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#FF5A1F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
              <Quote className="w-4 h-4 text-[#FF5A1F]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
                MEMBER REALITY
              </span>
            </div>

            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9]">
              REAL LIFTERS. <span className="text-[#FF5A1F]">MEASURABLE PROGRESS.</span>
            </h2>
            <p className="font-body text-base text-[#9DA3AC] mt-2 max-w-xl">
              We don&apos;t pay influencers for photo shoots. These are everyday professionals who commit to progressive overload on our platform.
            </p>
          </div>

          {/* Navigation Buttons for carousel */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 bg-[#1D2025] hover:bg-[#22252B] text-[#F2EFE9] border border-[#2D3139] hover:border-[#FF5A1F] rounded-[2px] transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-[#1D2025] hover:bg-[#22252B] text-[#F2EFE9] border border-[#2D3139] hover:border-[#FF5A1F] rounded-[2px] transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedList.map((item, idx) => (
            <div
              key={item.name}
              className={`steel-card p-8 rounded-[2px] flex flex-col justify-between border ${
                idx === activeIndex
                  ? "border-[#FF5A1F]/60 bg-[#1A1D22] shadow-[0_0_30px_rgba(255,90,31,0.1)]"
                  : "border-[#2D3139] bg-[#16181C]"
              } transition-all duration-300`}
            >
              <div>
                {/* PR Badge with metric unit */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#22252B] border border-[#373C44] rounded-[2px] text-xs font-mono text-[#FF5A1F]">
                    <Dumbbell className="w-3.5 h-3.5" />
                    <span>{item.prHighlight}</span>
                  </div>

                  <Quote className="w-8 h-8 text-[#2D3139]" />
                </div>

                {/* Quote Text */}
                <p className="font-body text-base text-[#F2EFE9] leading-relaxed mb-8 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info with Photo */}
              <div className="pt-6 border-t border-[#2D3139] flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#FF5A1F]/40 bg-[#22252B] flex-shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover grayscale contrast-125"
                  />
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-[#F2EFE9] uppercase tracking-wide">
                    {item.name}
                  </div>
                  <div className="font-mono text-xs text-[#9DA3AC]">
                    {item.profession} • <span className="text-[#6B7178]">{item.tenure}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* If Teaser Mode on Homepage: Link to Full Stories Page */}
        {isTeaser && (
          <div className="mt-12 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#22252B] hover:bg-[#2A2D33] text-[#F2EFE9] font-mono text-xs uppercase tracking-wider font-semibold rounded-[2px] border border-[#373C44] hover:border-[#FF5A1F] transition-all group"
            >
              <span>Read All Verified Member PR Stories</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FF5A1F] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
