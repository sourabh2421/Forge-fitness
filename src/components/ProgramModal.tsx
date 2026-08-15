"use client";

import Image from "next/image";
import { X, Clock, Gauge, Target, CheckCircle2, ArrowRight } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";

export interface ProgramData {
  id: string;
  title: string;
  category: string;
  iconName: string;
  imageUrl: string;
  shortDesc: string;
  fullDesc: string;
  intensity: "Moderate" | "High" | "Maximum";
  intensityScore: number;
  duration: string;
  classSize: string;
  targetFocus: string[];
  equipment: string[];
  scheduleSnippet: string;
}

interface ProgramModalProps {
  program: ProgramData | null;
  onClose: () => void;
}

export function ProgramModal({ program, onClose }: ProgramModalProps) {
  const { openModal } = useTrialModal();
  if (!program) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#16181C] border border-[#2D3139] rounded-[2px] shadow-2xl overflow-hidden text-[#F2EFE9] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Image Header */}
        <div className="relative h-48 sm:h-56 w-full bg-[#1D2025] overflow-hidden border-b border-[#2D3139]">
          <Image
            src={program.imageUrl}
            alt={program.title}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-cover object-center grayscale contrast-125 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16181C] via-[#16181C]/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-[#9DA3AC] hover:text-[#F2EFE9] bg-[#16181C]/80 backdrop-blur-sm border border-[#2D3139] rounded-[2px] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title and Category */}
          <div className="absolute bottom-4 left-6 right-6 z-10">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF5A1F] font-bold block mb-1">
              {program.category}
            </span>
            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F2EFE9]">
              {program.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="font-body text-sm text-[#B8B2A7] leading-relaxed">
            {program.fullDesc}
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="steel-card p-3 rounded-[2px]">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9DA3AC] mb-1">
                <Gauge className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>INTENSITY</span>
              </div>
              <div className="font-mono text-sm font-bold text-[#F2EFE9]">
                {program.intensity}
              </div>
            </div>

            <div className="steel-card p-3 rounded-[2px]">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9DA3AC] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>DURATION</span>
              </div>
              <div className="font-mono text-sm font-bold text-[#F2EFE9]">
                {program.duration}
              </div>
            </div>

            <div className="steel-card p-3 rounded-[2px]">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9DA3AC] mb-1">
                <Target className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>CAPACITY</span>
              </div>
              <div className="font-mono text-sm font-bold text-[#F2EFE9]">
                {program.classSize}
              </div>
            </div>
          </div>

          {/* Target Outcomes */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-3">
              PRIMARY ADAPTATIONS
            </h4>
            <div className="space-y-2">
              {program.targetFocus.map((tf, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-[#F2EFE9]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5A1F] flex-shrink-0" />
                  <span>{tf}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Loaded in KG */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-2">
              ARSENAL & EQUIPMENT
            </h4>
            <div className="flex flex-wrap gap-2">
              {program.equipment.map((eq, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#22252B] border border-[#2D3139] text-[#9DA3AC] font-mono text-xs rounded-[2px]"
                >
                  {eq}
                </span>
              ))}
            </div>
          </div>

          {/* Schedule Notice */}
          <div className="p-3.5 bg-[#22252B] border border-[#2D3139] rounded-[2px] text-xs font-mono text-[#B8B2A7]">
            <span className="text-[#FF5A1F] font-bold">WEEKLY SCHEDULE: </span>
            {program.scheduleSnippet}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#22252B] border-t border-[#2D3139] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#9DA3AC]">
            3-Day trial includes full access to this session.
          </span>
          <button
            onClick={() => {
              onClose();
              openModal(`Program: ${program.title}`);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] text-white font-mono text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded-[2px] transition-all shadow-[0_0_15px_-3px_rgba(255,90,31,0.5)] cursor-pointer"
          >
            <span>Book Trial For This Class</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
