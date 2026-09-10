"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Layers,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProgramData, ProgramModal } from "./ProgramModal";
import { MidPageCTAStrip } from "./SectionCTA";

interface ProgramsProps {
  isTeaser?: boolean;
}

export function Programs({ isTeaser = false }: ProgramsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedProgram, setSelectedProgram] = useState<ProgramData | null>(
    null
  );

  const programs: ProgramData[] = [
    {
      id: "strength-powerlifting",
      title: "Strength & Heavy Iron",
      category: "BARBELL FOUNDATION",
      iconName: "Dumbbell",
      imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "Periodized barbell training focusing on squat, bench press, deadlift, and overhead press with calibrated steel.",
      fullDesc:
        "Designed for pure strength progression and lean muscle accrual. We utilize linear periodization, RPE coaching, and biomechanical video review to build absolute force production safely.",
      intensity: "High",
      intensityScore: 4,
      duration: "60 Minutes",
      classSize: "Max 12 Lifters",
      targetFocus: [
        "1RM & 5RM compound lift progression",
        "Tendon and bone density reinforcement",
        "Posterior chain & core anti-flexion",
      ],
      equipment: [
        "Eleiko Competition Bars (20 KG)",
        "Rogue Racks",
        "Calibrated Metric Plates",
        "Chalk",
      ],
      scheduleSnippet: "Daily at 6:00 AM, 12:00 PM, 5:30 PM, 7:00 PM",
    },
    {
      id: "forged-hiit-conditioning",
      title: "High-Intensity Conditioning (HIIT)",
      category: "HIGH-OUTPUT ENGINE",
      iconName: "Flame",
      imageUrl: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "High-density intervals combining kettlebells, sandbags, sled pushes, and plyometrics for relentless conditioning.",
      fullDesc:
        "Engineered to test your aerobic threshold and mental grit. High-workload interval training using non-traditional implements like heavy sandbags, slam balls, and farmer carries.",
      intensity: "Maximum",
      intensityScore: 5,
      duration: "50 Minutes",
      classSize: "Max 16 Athletes",
      targetFocus: [
        "VO2 max capacity expansion",
        "Metabolic fat oxidation & lactate clearance",
        "Functional work capacity under fatigue",
      ],
      equipment: [
        "Iron Kettlebells (16–48 KG)",
        "Rogue Sandbags",
        "Plyo Boxes",
        "Battle Ropes",
      ],
      scheduleSnippet: "Mon/Wed/Fri at 7:00 AM, 9:00 AM, 6:00 PM",
    },
    {
      id: "tactical-endurance-engine",
      title: "Tactical Cardio & Ergs",
      category: "SUSTAINED AEROBIC",
      iconName: "Zap",
      imageUrl: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "Pacing and engine development utilizing Concept2 RowErgs, SkiErgs, Echo Bikes, and 40-yard turf prowler sprints.",
      fullDesc:
        "Structured zone 2 and zone 4 aerobic endurance sessions. Learn pacing strategies, wattage maintenance, and mental endurance without the joint pounding of excessive road running.",
      intensity: "High",
      intensityScore: 4,
      duration: "45 Minutes",
      classSize: "Max 14 Athletes",
      targetFocus: [
        "Mitochondrial density development",
        "Low-impact cardiovascular conditioning",
        "Pacing strategy & breathing control",
      ],
      equipment: [
        "Concept2 Rowers & SkiErgs",
        "Rogue Echo Bikes",
        "40-Yard Turf Track",
        "Tank M1 Sleds",
      ],
      scheduleSnippet: "Tue/Thu at 6:30 AM, 11:30 AM, 6:30 PM • Sat 9:00 AM",
    },
    {
      id: "personal-coaching",
      title: "1-on-1 Personal Coaching",
      category: "BESPOKE PROGRAMMING",
      iconName: "UserCheck",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "Dedicated one-on-one instruction, movement screening, and custom programming tailored to your specific biomechanics.",
      fullDesc:
        "The highest standard of individualized strength instruction. Your coach analyzes your limb lengths, mobility limitations, and athletic history to write weekly periodized blocks.",
      intensity: "Moderate",
      intensityScore: 3,
      duration: "60 Minutes",
      classSize: "1-on-1 Private Platform",
      targetFocus: [
        "Corrective movement mechanics",
        "Rapid technical mastery & PR breakthroughs",
        "Injury rehabilitation & resilience",
      ],
      equipment: [
        "Private Lifting Platform",
        "Velocity-Based Enode Sensors",
        "Custom Specialty Bars",
      ],
      scheduleSnippet: "Flexible 7-Day Booking by Appointment",
    },
    {
      id: "yoga-mobility",
      title: "Iron Mobility & Restoration",
      category: "JOINT HEALTH",
      iconName: "Compass",
      imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "Active joint mobility, loaded stretching, and thoracic decompression designed specifically for strength athletes.",
      fullDesc:
        "Heavy lifters need bulletproof hips, mobile ankles, and healthy rotator cuffs. This class focuses on loaded end-range mobility, active stretching, and breath mechanics to accelerate recovery.",
      intensity: "Moderate",
      intensityScore: 2,
      duration: "50 Minutes",
      classSize: "Max 15 Lifters",
      targetFocus: [
        "Hip internal/external rotation",
        "Thoracic spine extension for overhead stability",
        "Parasympathetic nervous system recovery",
      ],
      equipment: [
        "Mobility Bands",
        "Foam Rollers & Lacrosse Balls",
        "Yoga Blocks",
        "Stall Bars",
      ],
      scheduleSnippet: "Sun 10:00 AM, Wed 7:30 PM",
    },
    {
      id: "performance-nutrition",
      title: "Performance Fuel & Macros",
      category: "METABOLIC NUTRITION",
      iconName: "Apple",
      imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
      shortDesc:
        "Practical, no-nonsense macro coaching, hydration strategy, and supplement guidance for body composition and recovery.",
      fullDesc:
        "Nutrition tailored to fuel intense barbell work. We build sustainable meal structures with adequate protein synthesis, pre/post workout carbohydrate timing, and electrolyte balance.",
      intensity: "Moderate",
      intensityScore: 3,
      duration: "Bi-Weekly Check-in",
      classSize: "1-on-1 Consultation",
      targetFocus: [
        "Lean mass accretion & fat loss",
        "Intra-workout hydration & energy",
        "Sleep & systemic recovery optimization",
      ],
      equipment: [
        "InBody 570 Body Composition Scan",
        "Custom Macro Matrix Software",
      ],
      scheduleSnippet: "Scheduled Consultations & Digital Tracking",
    },
  ];

  const displayedPrograms = isTeaser ? programs.slice(0, 3) : programs;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".program-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className={`bg-[#101215] border-b border-[#2D3139] relative ${
        isTeaser ? "py-24 sm:py-32" : "py-16 sm:py-24"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
              <Layers className="w-4 h-4 text-[#FF5A1F]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
                {isTeaser ? "PROGRAM PREVIEW" : "TRAINING ARSENAL"}
              </span>
            </div>

            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9]">
              PROGRAMS BUILT FOR <span className="text-[#FF5A1F]">OUTPUT</span>
            </h2>
            <p className="font-body text-base text-[#9DA3AC] mt-3">
              Every class follows deliberate progression models. No random
              workouts created 5 minutes before class starts.
            </p>
          </div>

          <div className="font-mono text-xs text-[#9DA3AC] bg-[#16181C] p-4 border border-[#2D3139] rounded-[2px] max-w-xs">
            <span className="text-[#FF5A1F] font-bold">COACH-LED:</span> All sessions capped at 12–16 members to guarantee hands-on technical instruction.
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedPrograms.map((prog, idx) => (
            <React.Fragment key={prog.id}>
              <div
                onClick={() => setSelectedProgram(prog)}
                className="program-card steel-card steel-card-hover rounded-[2px] overflow-hidden cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  {/* Authentic Category Imagery with #16181C gradient overlay */}
                  <div className="relative h-48 w-full bg-[#1D2025] overflow-hidden border-b border-[#2D3139]">
                    <Image
                      src={prog.imageUrl}
                      alt={prog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center grayscale contrast-125 group-hover:scale-105 transition-transform duration-500 opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D2025] via-[#1D2025]/40 to-transparent" />
                    
                    <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider text-[#F2EFE9] bg-black/70 px-2.5 py-1 border border-white/10 rounded-[2px]">
                      {prog.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F2EFE9] mb-2 group-hover:text-[#FF5A1F] transition-colors">
                      {prog.title}
                    </h3>

                    <p className="font-body text-sm text-[#B8B2A7] leading-relaxed mb-4">
                      {prog.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-[#2D3139] flex items-center justify-between text-xs font-mono text-[#9DA3AC]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                    <span>{prog.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#FF5A1F] font-bold group-hover:translate-x-1 transition-transform">
                    <span>VIEW DETAILS</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Mid-page CTA strip after the 3rd card on full-page view */}
              {!isTeaser && idx === 2 && (
                <div key="mid-cta" className="md:col-span-2 lg:col-span-3">
                  <MidPageCTAStrip source="Programs Page: Mid-Page Strip" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Teaser CTA */}
        {isTeaser && (
          <div className="mt-14 text-center">
            <Link
              href="/programs"
              className="inline-flex items-center gap-3 bg-[#22252B] hover:bg-[#2A2D33] text-[#F2EFE9] hover:text-[#FF5A1F] font-mono text-xs uppercase tracking-wider font-bold px-8 py-4 rounded-[2px] border border-[#373C44] hover:border-[#FF5A1F] transition-all shadow-md"
            >
              <span>Explore All 6 Training Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Program Deep Dive Modal */}
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </section>
  );
}
