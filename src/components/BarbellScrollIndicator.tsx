"use client";

import { useEffect, useState } from "react";
import { Dumbbell } from "lucide-react";

export function BarbellScrollIndicator() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentScroll = window.scrollY;
        const progress = Math.min(
          100,
          Math.max(0, (currentScroll / totalScroll) * 100)
        );
        setScrollPercent(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Plates loaded based on scroll depth: 20kg (red), 15kg (blue), 10kg (yellow), 5kg (green), 2.5kg (white)
  const has20kg = scrollPercent >= 15;
  const has15kg = scrollPercent >= 35;
  const has10kg = scrollPercent >= 55;
  const has5kg = scrollPercent >= 75;
  const has2_5kg = scrollPercent >= 90;

  // Calculate current loaded barbell weight (bar = 20kg + pairs of plates)
  let totalWeightKg = 20;
  if (has20kg) totalWeightKg += 40;
  if (has15kg) totalWeightKg += 30;
  if (has10kg) totalWeightKg += 20;
  if (has5kg) totalWeightKg += 10;
  if (has2_5kg) totalWeightKg += 5;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 bg-[#101215]/95 backdrop-blur-md border-b border-[#2D3139] px-4 sm:px-8 lg:px-12 xl:px-16 py-2 flex items-center justify-between transition-all duration-300 text-xs font-mono select-none"
      aria-label="Scroll progress metric barbell indicator"
    >
      {/* Left: Barbell loading motif */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[#6B7178] text-[11px]">
          <Dumbbell className="w-3.5 h-3.5 text-[#FF5A1F]" />
          <span className="hidden sm:inline uppercase tracking-wider text-[#9DA3AC]">
            Barbell Load:
          </span>
        </div>

        {/* Visual Olympic Barbell Sleeve with stacking plates (metric) */}
        <div className="flex items-center gap-1 bg-[#16181C] px-2.5 py-1 rounded-[2px] border border-[#2D3139]">
          {/* Left Sleeve Stop */}
          <div className="w-1.5 h-5 bg-[#444A56] rounded-[1px]" />
          {/* Left Collar */}
          <div className="w-1 h-4 bg-[#6B7178]" />

          {/* Left Plates Stack (mirrored) */}
          <div className="flex items-center gap-0.5 flex-row-reverse">
            {has20kg && (
              <div
                className="w-1.5 h-6 bg-[#FF5A1F] rounded-[1px] border border-[#8C2F1B] transition-all duration-300 animate-in fade-in"
                title="20 KG Red Bumper Plate"
              />
            )}
            {has15kg && (
              <div
                className="w-1.5 h-5 bg-[#3B82F6] rounded-[1px] border border-[#1D4ED8] transition-all duration-300 animate-in fade-in"
                title="15 KG Blue Bumper Plate"
              />
            )}
            {has10kg && (
              <div
                className="w-1.5 h-4.5 bg-[#EAB308] rounded-[1px] border border-[#A16207] transition-all duration-300 animate-in fade-in"
                title="10 KG Yellow Bumper Plate"
              />
            )}
            {has5kg && (
              <div
                className="w-1.5 h-3.5 bg-[#22C55E] rounded-[1px] border border-[#15803D] transition-all duration-300 animate-in fade-in"
                title="5 KG Green Plate"
              />
            )}
            {has2_5kg && (
              <div
                className="w-1.5 h-2.5 bg-[#F2EFE9] rounded-[1px] border border-[#9DA3AC] transition-all duration-300 animate-in fade-in"
                title="2.5 KG White Plate"
              />
            )}
          </div>

          {/* Center Bar Shaft */}
          <div className="w-10 sm:w-16 h-1.5 bg-[#6B7178] relative overflow-hidden rounded-[1px]">
            <div
              className="h-full bg-[#FF5A1F] transition-all duration-150"
              style={{ width: `${scrollPercent}%` }}
            />
          </div>

          {/* Right Plates Stack */}
          <div className="flex items-center gap-0.5">
            {has20kg && (
              <div
                className="w-1.5 h-6 bg-[#FF5A1F] rounded-[1px] border border-[#8C2F1B] transition-all duration-300 animate-in fade-in"
                title="20 KG Red Bumper Plate"
              />
            )}
            {has15kg && (
              <div
                className="w-1.5 h-5 bg-[#3B82F6] rounded-[1px] border border-[#1D4ED8] transition-all duration-300 animate-in fade-in"
                title="15 KG Blue Bumper Plate"
              />
            )}
            {has10kg && (
              <div
                className="w-1.5 h-4.5 bg-[#EAB308] rounded-[1px] border border-[#A16207] transition-all duration-300 animate-in fade-in"
                title="10 KG Yellow Bumper Plate"
              />
            )}
            {has5kg && (
              <div
                className="w-1.5 h-3.5 bg-[#22C55E] rounded-[1px] border border-[#15803D] transition-all duration-300 animate-in fade-in"
                title="5 KG Green Plate"
              />
            )}
            {has2_5kg && (
              <div
                className="w-1.5 h-2.5 bg-[#F2EFE9] rounded-[1px] border border-[#9DA3AC] transition-all duration-300 animate-in fade-in"
                title="2.5 KG White Plate"
              />
            )}
          </div>

          {/* Right Collar */}
          <div className="w-1 h-4 bg-[#6B7178]" />
          {/* Right Sleeve Stop */}
          <div className="w-1.5 h-5 bg-[#444A56] rounded-[1px]" />
        </div>

        <span className="text-[#F2EFE9] font-bold text-xs tracking-tight">
          {totalWeightKg} <span className="text-[#FF5A1F]">KG</span>
        </span>
      </div>


    </div>
  );
}
