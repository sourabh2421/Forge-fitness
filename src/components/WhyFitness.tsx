"use client";

import { useEffect, useRef } from "react";
import { Activity, Brain, HeartPulse, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface WhyFitnessProps {
  isTeaser?: boolean;
}

export function WhyFitness({ isTeaser = false }: WhyFitnessProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const num1Ref = useRef<HTMLDivElement>(null);
  const num2Ref = useRef<HTMLDivElement>(null);
  const num3Ref = useRef<HTMLDivElement>(null);

  const pillars = [
    {
      id: "equipment",
      statLabel: "EQUIPMENT RANGE",
      statDisplay: "WIDE",
      title: "Modern Equipment & Clean Facility",
      icon: HeartPulse,
      accentColor: "#FF5A1F",
      points: [
        "A wide variety of free weights and cardio machines ensure there's always something to work with, regardless of your fitness level.",
        "The facility is consistently clean, well-maintained, and organised — creating an environment where you can focus entirely on your workout.",
        "Regular equipment maintenance and a welcoming layout make every session productive and enjoyable.",
      ],
      citation: "Rated by members: Cleanliness & Equipment Variety",
    },
    {
      id: "classes",
      statLabel: "GROUP CLASSES",
      statDisplay: "4+",
      title: "Group Classes for Every Interest",
      icon: Brain,
      accentColor: "#3B82F6",
      points: [
        "Energetic Yoga, Zumba, Bhangra, and functional training sessions led by enthusiastic instructors who make every class worth showing up to.",
        "Group classes keep motivation high and add variety to your routine — whether you're a beginner or a regular.",
        "Dietician support is available to complement your training with a personalised nutrition plan.",
      ],
      citation: "Members love: Group Classes & Dietician Support",
    },
    {
      id: "trainers",
      statLabel: "TRAINER QUALITY",
      statDisplay: "TOP",
      title: "Knowledgeable, Supportive Trainers",
      icon: Users,
      accentColor: "#EAB308",
      points: [
        "Trainers at One Country Fitness are attentive, approachable, and focused on teaching correct form and technique — not just counting reps.",
        "Whether you're just starting out or pushing past a plateau, the staff genuinely invest in your progress and keep you on track.",
        "The motivating atmosphere at the gym is a direct reflection of the positivity and professionalism of its coaches and staff.",
      ],
      citation: "Members praise: Trainer Guidance & Positive Atmosphere",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (num1Ref.current) num1Ref.current.innerText = "WIDE";
      if (num2Ref.current) num2Ref.current.innerText = "4+";
      if (num3Ref.current) num3Ref.current.innerText = "TOP";
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        onEnter: () => {
          if (num1Ref.current) num1Ref.current.innerText = "WIDE";
          if (num2Ref.current) num2Ref.current.innerText = "4+";
          if (num3Ref.current) num3Ref.current.innerText = "TOP";
        },
      });

      gsap.utils.toArray<HTMLElement>(".why-item").forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 35,
          duration: 0.7,
          delay: index * 0.1,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-fitness"
      ref={sectionRef}
      className={`bg-[#16181C] border-b border-[#2D3139] relative ${
        isTeaser ? "py-24 sm:py-32" : "py-16 sm:py-24"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
            <Activity className="w-4 h-4 text-[#FF5A1F]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
              WHY ONE COUNTRY FITNESS
            </span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9] mb-4">
            WHAT MAKES US <span className="text-[#FF5A1F]">DIFFERENT</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-[#9DA3AC] leading-relaxed">
            From world-class equipment to energising group classes and genuinely supportive trainers — here’s what our members love most about training at One Country Fitness.
          </p>
        </div>

        {/* Editorial 3-Pillar Split Layout */}
        <div className="space-y-12 sm:space-y-16">
          {/* Pillar 1 */}
          <div className="why-item grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-12 sm:pb-16 border-b border-[#2D3139]/80">
            <div className="lg:col-span-4 steel-card p-6 sm:p-8 rounded-[2px] border-l-4 border-l-[#FF5A1F] relative overflow-hidden">
              <div className="font-mono text-xs uppercase tracking-widest text-[#9DA3AC] mb-2 font-bold">
                {pillars[0].statLabel}
              </div>
              <div
                ref={num1Ref}
                className="font-mono font-black text-5xl sm:text-6xl lg:text-7xl text-[#FF5A1F] tracking-tighter ember-text-glow leading-none mb-3"
              >
                WIDE
              </div>
              <div className="text-xs font-mono text-[#6B7178] border-t border-[#2D3139] pt-2.5">
                {pillars[0].citation}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F2EFE9] uppercase tracking-tight">
                {pillars[0].title}
              </h3>
              <div className="space-y-2.5 pt-1">
                {pillars[0].points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] mt-2 flex-shrink-0" />
                    <p className="font-body text-sm text-[#B8B2A7] leading-relaxed">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="why-item grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-12 sm:pb-16 border-b border-[#2D3139]/80">
            <div className="lg:col-span-4 steel-card p-6 sm:p-8 rounded-[2px] border-l-4 border-l-[#3B82F6] relative overflow-hidden">
              <div className="font-mono text-xs uppercase tracking-widest text-[#9DA3AC] mb-2 font-bold">
                {pillars[1].statLabel}
              </div>
              <div
                ref={num2Ref}
                className="font-mono font-black text-5xl sm:text-6xl lg:text-7xl text-[#F2EFE9] tracking-tighter leading-none mb-3"
              >
                4+
              </div>
              <div className="text-xs font-mono text-[#6B7178] border-t border-[#2D3139] pt-2.5">
                {pillars[1].citation}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F2EFE9] uppercase tracking-tight">
                {pillars[1].title}
              </h3>
              <div className="space-y-2.5 pt-1">
                {pillars[1].points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 flex-shrink-0" />
                    <p className="font-body text-sm text-[#B8B2A7] leading-relaxed">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="why-item grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-4 steel-card p-6 sm:p-8 rounded-[2px] border-l-4 border-l-[#EAB308] relative overflow-hidden">
              <div className="font-mono text-xs uppercase tracking-widest text-[#9DA3AC] mb-2 font-bold">
                {pillars[2].statLabel}
              </div>
              <div
                ref={num3Ref}
                className="font-mono font-black text-5xl sm:text-6xl lg:text-7xl text-[#EAB308] tracking-tighter leading-none mb-3"
              >
                TOP
              </div>
              <div className="text-xs font-mono text-[#6B7178] border-t border-[#2D3139] pt-2.5">
                {pillars[2].citation}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F2EFE9] uppercase tracking-tight">
                {pillars[2].title}
              </h3>
              <div className="space-y-2.5 pt-1">
                {pillars[2].points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308] mt-2 flex-shrink-0" />
                    <p className="font-body text-sm text-[#B8B2A7] leading-relaxed">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
