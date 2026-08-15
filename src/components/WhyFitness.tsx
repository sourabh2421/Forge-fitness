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
      id: "physical",
      statLabel: "ADDED HEALTHSPAN",
      statDisplay: "+9 YRS",
      title: "Skeletal & Metabolic Longevity",
      icon: HeartPulse,
      accentColor: "#FF5A1F",
      points: [
        "Progressive barbell loading increases bone mineral density, reversing age-related osteopenia.",
        "Preserves metabolic health and insulin sensitivity through lean skeletal muscle mass retention.",
        "Compound multi-joint movements maintain pain-free mobility across your entire lifespan.",
      ],
      citation: "Source: British Journal of Sports Medicine",
    },
    {
      id: "mental",
      statLabel: "CORTISOL & STRESS",
      statDisplay: "-27%",
      title: "Neurological Resilience & Focus",
      icon: Brain,
      accentColor: "#3B82F6",
      points: [
        "Heavy lifting demands total present focus, shutting down cognitive fatigue and work anxiety.",
        "Clinical trials show 27% reduction in baseline stress within 8 weeks of barbell work.",
        "Increases deep delta-wave sleep cycles, restoring daytime mental clarity.",
      ],
      citation: "Source: JAMA Psychiatry Meta-Analysis",
    },
    {
      id: "community",
      statLabel: "MULTI-YEAR ADHERENCE",
      statDisplay: "3.4x",
      title: "Culture & True Accountability",
      icon: Users,
      accentColor: "#EAB308",
      points: [
        "Commercial fitness fails because isolation breeds excuses. Here, coaches and peers know your numbers.",
        "Athletes training in cohesive environments maintain 3.4x longer consistency than solo gym-goers.",
        "Zero ego-lifting: beginners and competitive lifters share identical platform respect.",
      ],
      citation: "Source: Journal of Strength & Conditioning",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (num1Ref.current) num1Ref.current.innerText = "+9 YRS";
      if (num2Ref.current) num2Ref.current.innerText = "-27%";
      if (num3Ref.current) num3Ref.current.innerText = "3.4x";
      return;
    }

    const ctx = gsap.context(() => {
      const statsObj = { v1: 0, v2: 0, v3: 0 };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        onEnter: () => {
          gsap.to(statsObj, {
            v1: 9,
            v2: 27,
            v3: 3.4,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: () => {
              if (num1Ref.current) {
                num1Ref.current.innerText = `+${Math.floor(statsObj.v1)} YRS`;
              }
              if (num2Ref.current) {
                num2Ref.current.innerText = `-${Math.floor(statsObj.v2)}%`;
              }
              if (num3Ref.current) {
                num3Ref.current.innerText = `${statsObj.v3.toFixed(1)}x`;
              }
            },
          });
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
              THE HARD SCIENCE
            </span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9] mb-4">
            WHY HEAVY TRAINING <span className="text-[#FF5A1F]">MATTERS</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-[#9DA3AC] leading-relaxed">
            We do not sell quick fixes or 15-minute fads. We coach biological reality: your body adapts specifically to the demands placed upon it.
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
                +9 YRS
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
                -27%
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
                3.4x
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
