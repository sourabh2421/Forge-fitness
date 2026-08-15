"use client";

import { useEffect, useRef, useState } from "react";
import { Dumbbell } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Static data — defined outside component to avoid useEffect dep changes
const milestones = [
    {
      year: "2016",
      plateColor: "bg-[#71717A]",
      plateLabel: "10 KG",
      plateHeight: "h-20 sm:h-24",
      plateWidth: "w-3 sm:w-4",
      title: "The Garage Above The Hardware Store",
      stats: "20 Founding Lifters • 1 Squat Rack",
      description:
        "Started in an unheated 600 sq ft loft above an ironmonger's shop. No air conditioning, just chalk, cast iron plates, and 20 dedicated lifters who showed up at 5:30 AM every morning.",
      weightLoaded: "60 KG",
      tag: "GENESIS",
    },
    {
      year: "2018",
      plateColor: "bg-[#3B82F6]",
      plateLabel: "15 KG",
      plateHeight: "h-28 sm:h-32",
      plateWidth: "w-3 sm:w-4",
      title: "First Full-Time Coaches & Class Formats",
      stats: "150 Active Members • 6 Power Racks",
      description:
        "Brought on our first full-time certified strength & conditioning coach. Introduced structured periodized group classes, combining barbell fundamentals with high-intensity engine work.",
      weightLoaded: "100 KG",
      tag: "EXPANSION",
    },
    {
      year: "2020",
      plateColor: "bg-[#EAB308]",
      plateLabel: "10 KG",
      plateHeight: "h-24 sm:h-28",
      plateWidth: "w-3 sm:w-4",
      title: "Lockdown Rebuild & At-Home Loaner Racks",
      stats: "100% Retained Cohesion • 40 Home Rigs Loaned",
      description:
        "When gyms closed, we delivered every barbell and bumper plate to our members' doorsteps. Daily live Zoom barbell critiques, remote programming, and zero dropouts.",
      weightLoaded: "130 KG",
      tag: "RESILIENCE",
    },
    {
      year: "2022",
      plateColor: "bg-[#FF5A1F]",
      plateLabel: "20 KG",
      plateHeight: "h-36 sm:h-44",
      plateWidth: "w-3.5 sm:w-5",
      title: "Relocation to 8,000 Sq Ft Industrial Facility",
      stats: "8,000 Sq Ft • 14 Olympic Platforms • Turf Track",
      description:
        "Moved into our current heavy-timber and brick warehouse. Custom Rogue rigs, Eleiko competition bars, a 40-yard turf sled track, and a dedicated mobility mezzanine.",
      weightLoaded: "170 KG",
      tag: "FACILITY",
    },
    {
      year: "2024",
      plateColor: "bg-[#FF5A1F]",
      plateLabel: "20 KG",
      plateHeight: "h-36 sm:h-44",
      plateWidth: "w-3.5 sm:w-5",
      title: "10,000 Lifters Transformed",
      stats: "10,000+ Coached • 95% Retention Rate",
      description:
        "Celebrated our 10,000th member trained. Our lifters have hit over 140,000 PRs, competed in state powerlifting meets, and proved that strength is built through patient consistency.",
      weightLoaded: "200 KG",
      tag: "MILESTONE",
    },
    {
      year: "TODAY",
      plateColor: "bg-[#FF5A1F]",
      plateLabel: "20 KG",
      plateHeight: "h-40 sm:h-48",
      plateWidth: "w-4 sm:w-6",
      title: "Still Coached by People Who Lift Beside You",
      stats: "12,000+ Strong • Uncompromising Standards",
      description:
        "We are still 100% independent and coach-owned. Every trainer on our floor trains in the same facility, chalks their hands on the same knurling, and holds you to the highest standard.",
      weightLoaded: "220+ KG (MAX LOAD)",
      tag: "THE FORGE WAY",
    },
  ];

export function JourneyTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const barbellRef = useRef<HTMLDivElement>(null);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      milestones.forEach((_, idx) => {
        ScrollTrigger.create({
          trigger: `#milestone-card-${idx}`,
          start: "top 75%",
          end: "bottom 25%",
          onEnter: () => setActiveMilestoneIndex(idx),
          onEnterBack: () => setActiveMilestoneIndex(idx),
        });

        gsap.from(`#milestone-card-${idx}`, {
          scrollTrigger: {
            trigger: `#milestone-card-${idx}`,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeMilestone = milestones[activeMilestoneIndex];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#101215] border-b border-[#2D3139] relative overflow-hidden"
    >
      <div className="absolute inset-0 knurl-pattern opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-4">
            <Dumbbell className="w-4 h-4 text-[#FF5A1F]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
              SIGNATURE TIMELINE
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#F2EFE9] mb-4">
            OUR JOURNEY: <span className="text-[#FF5A1F]">LOADING THE BAR</span>
          </h1>
          <p className="font-body text-base sm:text-lg text-[#9DA3AC] max-w-2xl mx-auto leading-relaxed">
            Just like heavy deadlifts, an ironclad gym isn’t built overnight.
            With each passing year, we’ve stacked on another calibrated plate of coaching pedigree and community grit.
          </p>
        </div>

        {/* SIGNATURE ELEMENT: Interactive Central Barbell Showcase */}
        <div className="sticky top-20 z-30 mb-16 bg-[#16181C]/95 backdrop-blur-md p-5 sm:p-7 rounded-[2px] border border-[#2D3139] shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-[#2D3139]">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-[#FF5A1F] rounded-full animate-ping" />
              <div>
                <span className="font-mono text-xs text-[#6B7178] uppercase tracking-wider block">
                  Current Era Weight Loaded
                </span>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F2EFE9] tracking-tight">
                  {activeMilestone.weightLoaded}
                </span>
              </div>
            </div>

            {/* Quick Era Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {milestones.map((m, idx) => (
                <button
                  key={m.year}
                  onClick={() => {
                    setActiveMilestoneIndex(idx);
                    const el = document.getElementById(`milestone-card-${idx}`);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`px-3.5 py-1.5 font-mono text-xs rounded-[2px] transition-all cursor-pointer ${
                    activeMilestoneIndex === idx
                      ? "bg-[#FF5A1F] text-white font-bold shadow-[0_0_15px_rgba(255,90,31,0.5)]"
                      : "bg-[#22252B] text-[#9DA3AC] hover:text-[#F2EFE9] border border-[#2D3139]"
                  }`}
                >
                  {m.year}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Olympic Barbell Visualization */}
          <div
            ref={barbellRef}
            className="flex items-center justify-center py-6 px-2 overflow-x-auto min-h-[140px]"
          >
            {/* Left Barbell Sleeve Stop */}
            <div className="w-2.5 h-16 bg-[#444A56] rounded-l-[1px] border border-[#2D3139] flex-shrink-0" />
            <div className="w-2 h-10 bg-[#6B7178] flex-shrink-0" />

            {/* Left Loaded Plates Stack (mirrored) */}
            <div className="flex items-center gap-1 flex-row-reverse flex-shrink-0">
              {milestones.slice(0, activeMilestoneIndex + 1).map((m, idx) => (
                <div
                  key={`left-${idx}`}
                  className={`${m.plateWidth} ${m.plateHeight} ${m.plateColor} rounded-[1px] border border-black/40 flex items-center justify-center transition-all duration-300 transform scale-y-100 shadow-md relative group`}
                  title={`${m.year}: ${m.plateLabel}`}
                >
                  <span className="font-mono text-[7px] text-white/80 font-bold -rotate-90 select-none whitespace-nowrap hidden sm:inline">
                    {m.plateLabel}
                  </span>
                </div>
              ))}
            </div>

            {/* Knurled Center Bar Shaft (20KG standard) */}
            <div className="w-24 sm:w-48 md:w-64 h-3.5 bg-gradient-to-r from-[#4F555F] via-[#7B8391] to-[#4F555F] relative flex items-center justify-center flex-shrink-0 border-y border-[#2D3139]">
              <div className="text-[9px] font-mono tracking-widest text-black/80 uppercase font-black">
                FORGE STEEL • 20 KG BAR
              </div>
            </div>

            {/* Right Loaded Plates Stack */}
            <div className="flex items-center gap-1 flex-shrink-0">
              {milestones.slice(0, activeMilestoneIndex + 1).map((m, idx) => (
                <div
                  key={`right-${idx}`}
                  className={`${m.plateWidth} ${m.plateHeight} ${m.plateColor} rounded-[1px] border border-black/40 flex items-center justify-center transition-all duration-300 transform scale-y-100 shadow-md relative group`}
                  title={`${m.year}: ${m.plateLabel}`}
                >
                  <span className="font-mono text-[7px] text-white/80 font-bold rotate-90 select-none whitespace-nowrap hidden sm:inline">
                    {m.plateLabel}
                  </span>
                </div>
              ))}
            </div>

            {/* Right Barbell Sleeve Stop */}
            <div className="w-2 h-10 bg-[#6B7178] flex-shrink-0" />
            <div className="w-2.5 h-16 bg-[#444A56] rounded-r-[1px] border border-[#2D3139] flex-shrink-0" />
          </div>

          <div className="text-center font-mono text-xs text-[#9DA3AC] mt-2">
            Active Milestone:{" "}
            <span className="text-[#FF5A1F] font-bold">
              {activeMilestone.year} — {activeMilestone.tag}
            </span>{" "}
            ({activeMilestone.stats})
          </div>
        </div>

        {/* Milestone Cards Stack with generous spacing */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {milestones.map((milestone, idx) => {
            const isActive = activeMilestoneIndex === idx;
            return (
              <div
                key={milestone.year}
                id={`milestone-card-${idx}`}
                className={`steel-card p-7 sm:p-9 rounded-[2px] transition-all duration-300 relative border ${
                  isActive
                    ? "border-[#FF5A1F] shadow-[0_0_30px_-5px_rgba(255,90,31,0.3)] bg-[#22252B]"
                    : "border-[#2D3139] hover:border-[#444A56]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-[#2D3139]">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-3xl sm:text-4xl text-[#FF5A1F]">
                      {milestone.year}
                    </span>
                    <span className="px-2.5 py-1 bg-[#16181C] border border-[#2D3139] text-[#9DA3AC] font-mono text-xs uppercase tracking-wider rounded-[2px]">
                      {milestone.tag}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-[#6B7178]">
                    LOAD:{" "}
                    <span className="text-[#F2EFE9] font-bold">
                      {milestone.weightLoaded}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F2EFE9] uppercase tracking-tight mb-2">
                  {milestone.title}
                </h3>

                <div className="font-mono text-xs text-[#FF5A1F] font-semibold mb-4">
                  {milestone.stats}
                </div>

                <p className="font-body text-sm sm:text-base text-[#B8B2A7] leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
