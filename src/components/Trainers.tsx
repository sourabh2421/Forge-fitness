"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Shield } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTrialModal } from "@/context/TrialModalContext";
import { MidPageCTAStrip } from "./SectionCTA";

export function Trainers() {
  const { openModal } = useTrialModal();
  const sectionRef = useRef<HTMLDivElement>(null);

  const coaches = [
    {
      name: "Vikramaditya 'Iron' Rawat",
      title: "FOUNDER & HEAD OF STRENGTH",
      credentials: "CSCS • SENIOR S&C COACH • 330 KG DEADLIFT",
      bio: "14 years of competitive barbell coaching. Specializes in periodized powerlifting, force production, and biomechanical squat optimization.",
      specialty: "Powerlifting & Peak Force",
      imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1200&auto=format&fit=crop",
      experience: "14 Yrs",
    },
    {
      name: "Ananya Deshmukh",
      title: "HEAD OF OLYMPIC LIFTING & MOBILITY",
      credentials: "MS EXERCISE SCIENCE • NATIONAL WEIGHTLIFTING MEDALIST",
      bio: "Former national weightlifting competitor specializing in snatch efficiency, clean & jerk bar path, and loaded mobility restoration.",
      specialty: "Olympic Weightlifting",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
      experience: "10 Yrs",
    },
    {
      name: "Devraj 'Commander' Chauhan",
      title: "TACTICAL CONDITIONING & ENGINE LEAD",
      credentials: "EX-DEFENSE S&C • CPT • HYROX INDIA ELITE",
      bio: "Focuses on high-output aerobic engine building, lactate threshold management, and mental resilience under heavy loads.",
      specialty: "Engine & Tactical Conditioning",
      imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop",
      experience: "9 Yrs",
    },
    {
      name: "Pooja Sengupta, RD",
      title: "PERFORMANCE NUTRITION & RECOVERY",
      credentials: "SPORTS DIETITIAN • CSSD SPECIALIST • RECOVERY LEAD",
      bio: "Designs evidence-based macronutrient strategies and intra-workout fueling to maximize lean muscle retention and systemic recovery.",
      specialty: "Metabolic Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1200&auto=format&fit=crop",
      experience: "8 Yrs",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".coach-card", {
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
      id="trainers"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#16181C] border-b border-[#2D3139] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
              <Shield className="w-4 h-4 text-[#FF5A1F]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
                COACHING PEDIGREE
              </span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9]">
              COACHES WHO <span className="text-[#FF5A1F]">LIFT BESIDE YOU</span>
            </h1>
            <p className="font-body text-base text-[#9DA3AC] mt-2 max-w-xl">
              No junior interns holding clipboards. Every One Country Fitness coach holds elite certifications, active competitive credentials, and deep platform experience.
            </p>
          </div>

          <div className="font-mono text-xs text-[#9DA3AC] bg-[#22252B] p-4 border border-[#2D3139] rounded-[2px]">
            <span className="text-[#FF5A1F] font-bold">STANDARDS:</span> Minimum 5+ years platform experience required to coach on our floor.
          </div>
        </div>

        {/* 4 Coaches Grid with authentic Indian names and photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {coaches.map((coach, idx) => (
            <React.Fragment key={coach.name}>
              <div
                className="coach-card steel-card steel-card-hover rounded-[2px] overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Visual Coach Portrait */}
                <div className="relative h-64 w-full bg-[#1D2025] overflow-hidden border-b border-[#2D3139]">
                  <Image
                    src={coach.imageUrl}
                    alt={coach.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover object-top grayscale contrast-125 group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D2025] via-transparent to-transparent" />

                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/70 text-[#FF5A1F] font-mono text-[10px] uppercase font-bold rounded-[2px] border border-[#FF5A1F]/30">
                    {coach.experience} EXP
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF5A1F] font-bold block mb-1">
                    {coach.title}
                  </span>

                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F2EFE9] mb-2 group-hover:text-[#FF5A1F] transition-colors">
                    {coach.name}
                  </h3>

                  <div className="font-mono text-[11px] text-[#9DA3AC] bg-[#16181C] px-2.5 py-1 border border-[#2D3139] rounded-[2px] mb-4 inline-block">
                    {coach.credentials}
                  </div>

                  <p className="font-body text-xs text-[#B8B2A7] leading-relaxed mb-4">
                    {coach.bio}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#2D3139] flex items-center justify-between text-xs font-mono text-[#6B7178]">
                <span>FOCUS:</span>
                <span className="text-[#F2EFE9] font-semibold">{coach.specialty}</span>
              </div>
            </div>

            {/* Mid-page CTA strip after the 2nd coach */}
            {idx === 1 && (
              <div className="sm:col-span-2 lg:col-span-4">
                <MidPageCTAStrip source="Trainers Page: Mid-Page Strip" />
              </div>
            )}
          </React.Fragment>
          ))}
        </div>

        {/* Coach Booking CTA */}
        <div className="mt-16 p-8 steel-card rounded-[2px] border border-[#2D3139] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F2EFE9]">
              REQUEST 1-ON-1 COACHING EVALUATION
            </h3>
            <p className="font-body text-sm text-[#9DA3AC] mt-1">
              Book a 60-minute barbell movement screen and biomechanical critique with our senior coaching team.
            </p>
          </div>
          <button
            onClick={() => openModal("1-on-1 Coach Evaluation")}
            className="whitespace-nowrap px-7 py-3.5 bg-[#FF5A1F] hover:bg-[#E04812] text-white font-mono text-xs uppercase tracking-wider font-bold rounded-[2px] transition-all shadow-[0_0_20px_-3px_rgba(255,90,31,0.5)] cursor-pointer"
          >
            Book Free Screening
          </button>
        </div>
      </div>
    </section>
  );
}
