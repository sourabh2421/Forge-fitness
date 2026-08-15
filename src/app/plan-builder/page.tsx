"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Flame,
  Dumbbell,
  ArrowRight,
  ArrowLeft,
  Lock,
  CheckCircle2,
  Zap,
  Target,
  RefreshCw,
  Award,
  Utensils,
} from "lucide-react";
import gsap from "gsap";
import type { QuizPayload, ExerciseItem, FoodItem } from "@/app/api/generate-plan/route";

interface PlanResult {
  userSummary: {
    goal: string;
    experience: string;
    daysPerWeek: string;
    muscleFocus: string;
    equipment: string;
    dietPreference: string;
  };
  nutritionTarget: {
    bmr: number;
    tdee: number;
    targetCalories: number;
    goalLabel: string;
    proteinGrams: number;
    carbGrams: number;
    fatGrams: number;
  };
  day1Workout: ExerciseItem[];
  sampleFoods: FoodItem[];
  timestamp: string;
}

export default function PlanBuilderPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [planResult, setPlanResult] = useState<PlanResult | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<QuizPayload>({
    goal: "Build Muscle",
    experience: "Intermediate",
    daysPerWeek: "4-5",
    muscleFocus: "Upper Body",
    equipment: "Full Gym",
    dietPreference: "Vegetarian",
    age: 26,
    height: 175,
    weight: 74,
    sex: "Male",
  });

  // Restore existing session on mount — sessionStorage is only available client-side
  // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR guard: must be inside useEffect
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem("forge_plan_preview");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.nutritionTarget && parsed?.day1Workout) {
          setPlanResult(parsed);
        }
      }
    } catch {
      // Ignore sessionStorage read error
    }
  }, []);

  // Animate card transition on step change
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 15, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
      );
    }
  }, [currentStep, planResult, loading]);

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
    } else {
      generatePlan();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const generatePlan = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok || json.error) {
        throw new Error(json.error || "Failed to assemble plan blueprint.");
      }

      setPlanResult(json.data);
      sessionStorage.setItem("forge_plan_preview", JSON.stringify(json.data));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleRetake = () => {
    sessionStorage.removeItem("forge_plan_preview");
    setPlanResult(null);
    setCurrentStep(1);
    setError(null);
  };

  // Barbell Weight for Progress (Step 1 = 20kg, Step 7 = 140kg)
  const barbellProgressWeight = 20 + (currentStep - 1) * 20;

  return (
    <main className="min-h-screen bg-[#101215] text-[#F2EFE9] pt-14 sm:pt-20 md:pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF5A1F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Top Header Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#1D2025] border border-[#2D3139] rounded-[2px] mb-3">
            <Flame className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
              AI ENGINE & NUTRITION LAB
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F2EFE9] leading-none">
            BUILD YOUR <span className="text-[#FF5A1F]">CUSTOM PLAN</span>
          </h1>

          <p className="font-body text-sm sm:text-base text-[#9DA3AC] mt-2 max-w-lg mx-auto">
            Answer 7 quick questions. Our algorithm combines calibrated barbell programming with Mifflin-St Jeor metabolic calculations.
          </p>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="steel-card p-12 sm:p-16 rounded-[2px] border border-[#FF5A1F]/50 text-center space-y-6 animate-pulse bg-[#16181C]">
            <div className="w-16 h-16 bg-[#22252B] border-2 border-[#FF5A1F] rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(255,90,31,0.5)]">
              <Dumbbell className="w-8 h-8 text-[#FF5A1F] animate-spin" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-[#F2EFE9]">
                ANALYZING BIOMETRICS & IRON ARSENAL...
              </h2>
              <p className="font-mono text-xs text-[#9DA3AC] mt-2">
                Querying API Ninjas Exercise Database & Calibrating Metabolic Targets...
              </p>
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {error && !loading && (
          <div className="p-5 bg-red-950/40 border border-red-500/50 rounded-[2px] mb-8 text-center space-y-3">
            <p className="font-mono text-xs text-red-400">{error}</p>
            <button
              onClick={generatePlan}
              className="px-4 py-2 bg-[#FF5A1F] text-white font-mono text-xs uppercase font-bold rounded-[2px]"
            >
              Retry Plan Generation
            </button>
          </div>
        )}

        {/* QUIZ INTERFACE (When no planResult and not loading) */}
        {!planResult && !loading && (
          <div className="space-y-6">
            {/* Step Progress & Barbell Plate Stack */}
            <div className="steel-card p-4 sm:p-5 rounded-[2px] border border-[#2D3139] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#FF5A1F] bg-[#22252B] px-2.5 py-1 rounded-[2px] border border-[#373C44]">
                  STEP 0{currentStep} / 07
                </span>
                <span className="font-mono text-xs text-[#9DA3AC]">
                  {currentStep === 1 && "Primary Training Goal"}
                  {currentStep === 2 && "Lifting Experience Level"}
                  {currentStep === 3 && "Weekly Frequency Commitment"}
                  {currentStep === 4 && "Target Muscle Focus"}
                  {currentStep === 5 && "Equipment Access"}
                  {currentStep === 6 && "Dietary Preference"}
                  {currentStep === 7 && "Biometrics & Body Composition"}
                </span>
              </div>

              {/* Visual Mini Barbell Progress Plate */}
              <div className="flex items-center gap-2 font-mono text-xs text-[#6B7178]">
                <Dumbbell className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>LOAD:</span>
                <span className="text-[#F2EFE9] font-bold">
                  {barbellProgressWeight} <span className="text-[#FF5A1F]">KG</span>
                </span>
                <div className="w-24 sm:w-32 h-2 bg-[#22252B] rounded-full overflow-hidden ml-1">
                  <div
                    className="h-full bg-[#FF5A1F] transition-all duration-300"
                    style={{ width: `${(currentStep / 7) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Step Card Container */}
            <div
              ref={cardRef}
              className="steel-card p-6 sm:p-10 rounded-[2px] border border-[#2D3139] bg-[#16181C] shadow-2xl relative"
            >
              {/* STEP 1: PRIMARY GOAL */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 1 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      WHAT IS YOUR PRIMARY OBJECTIVE?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Determines your caloric surplus/deficit coefficient and training rep ranges.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Lose Fat",
                        desc: "Caloric deficit, high metabolic output, lean muscle retention.",
                        icon: Zap,
                      },
                      {
                        title: "Build Muscle",
                        desc: "Hypertrophy-specific volume, lean caloric surplus, progressive overload.",
                        icon: Dumbbell,
                      },
                      {
                        title: "Strength",
                        desc: "Peak force production, neurological powerlifting prep, calibrated low reps.",
                        icon: Award,
                      },
                      {
                        title: "General Fitness",
                        desc: "Engine building, mobility restoration, joint durability, athletic balance.",
                        icon: Target,
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = formData.goal === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              goal: item.title as QuizPayload["goal"],
                            })
                          }
                          className={`p-5 rounded-[2px] border text-left transition-all cursor-pointer flex items-start gap-4 ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-[2px] flex items-center justify-center flex-shrink-0 ${
                              isSelected
                                ? "bg-[#FF5A1F] text-white"
                                : "bg-[#16181C] text-[#9DA3AC] border border-[#2D3139]"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-display font-bold text-lg text-[#F2EFE9] uppercase">
                              {item.title}
                            </div>
                            <div className="font-body text-xs text-[#9DA3AC] mt-1 leading-relaxed">
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: EXPERIENCE LEVEL */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 2 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      WHAT IS YOUR LIFTING EXPERIENCE?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Maps directly to exercise movement complexity and volume thresholds.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        title: "Beginner",
                        label: "Under 1 Year",
                        desc: "Learning compound bar paths, motor control, and foundational mechanics.",
                      },
                      {
                        title: "Intermediate",
                        label: "1 to 3 Years",
                        desc: "Consistent lifter looking for periodized splits and breaking plateaus.",
                      },
                      {
                        title: "Expert",
                        label: "3+ Years",
                        desc: "Advanced barbell athlete demanding heavy loading and RPE autoregulation.",
                      },
                    ].map((item) => {
                      const isSelected = formData.experience === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              experience: item.title as QuizPayload["experience"],
                            })
                          }
                          className={`p-6 rounded-[2px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div>
                            <span className="font-mono text-[10px] uppercase text-[#FF5A1F] font-bold block mb-1">
                              {item.label}
                            </span>
                            <div className="font-display font-black text-2xl text-[#F2EFE9] uppercase mb-2">
                              {item.title}
                            </div>
                            <p className="font-body text-xs text-[#9DA3AC] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-[#2D3139] font-mono text-[11px] text-[#6B7178]">
                            {isSelected ? "✓ SELECTED" : "SELECT OPTION"}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: TRAINING FREQUENCY */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 3 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      HOW MANY DAYS PER WEEK CAN YOU TRAIN?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Tunes the total weekly systemic recovery allowance and TDEE activity multiplier.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        title: "2-3",
                        label: "2 to 3 Days / Week",
                        desc: "Full Body compound frequency. Ideal for high efficiency & recovery.",
                        multiplier: "1.375x TDEE",
                      },
                      {
                        title: "4-5",
                        label: "4 to 5 Days / Week",
                        desc: "Upper/Lower or Push-Pull splits. Optimal for lean muscle hypertrophy.",
                        multiplier: "1.55x TDEE",
                      },
                      {
                        title: "6+",
                        label: "6+ Days / Week",
                        desc: "High volume dedicated athlete split. Maximum intensity & dedication.",
                        multiplier: "1.725x TDEE",
                      },
                    ].map((item) => {
                      const isSelected = formData.daysPerWeek === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              daysPerWeek: item.title as QuizPayload["daysPerWeek"],
                            })
                          }
                          className={`p-6 rounded-[2px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div>
                            <div className="font-mono text-3xl font-bold text-[#FF5A1F] mb-1">
                              {item.title} <span className="text-xs text-[#F2EFE9]">DAYS</span>
                            </div>
                            <div className="font-display font-bold text-lg text-[#F2EFE9] uppercase mb-2">
                              {item.label}
                            </div>
                            <p className="font-body text-xs text-[#9DA3AC] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-[#2D3139] font-mono text-[10px] text-[#6B7178]">
                            ACTIVITY: {item.multiplier}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: MUSCLE FOCUS */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 4 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      WHAT IS YOUR TARGET MUSCLE FOCUS?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Determines which specific exercise pools are queried from the database.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Full Body",
                        desc: "Squat, press, hinge, pull — complete kinetic chain development.",
                      },
                      {
                        title: "Upper Body",
                        desc: "Chest, lats, shoulders, biceps, triceps, and upper back density.",
                      },
                      {
                        title: "Lower Body",
                        desc: "Quadriceps, hamstrings, glutes, adductors, and calf power.",
                      },
                      {
                        title: "Push-Pull-Legs",
                        desc: "Targeted movement patterns organized by antagonistic pairings.",
                      },
                    ].map((item) => {
                      const isSelected = formData.muscleFocus === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              muscleFocus: item.title as QuizPayload["muscleFocus"],
                            })
                          }
                          className={`p-5 rounded-[2px] border text-left transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div className="font-display font-bold text-xl text-[#F2EFE9] uppercase mb-1">
                            {item.title}
                          </div>
                          <p className="font-body text-xs text-[#9DA3AC]">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: EQUIPMENT ACCESS */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 5 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      WHAT EQUIPMENT DO YOU HAVE ACCESS TO?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Filters exercises to ensure every movement is executable in your training environment.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        title: "Full Gym",
                        desc: "Barbells, squat racks, calibrated plates, dumbbells, cable rigs.",
                      },
                      {
                        title: "Home/Minimal Equipment",
                        desc: "Dumbbells, pull-up bar, resistance bands, adjustable bench.",
                      },
                      {
                        title: "Bodyweight Only",
                        desc: "Calisthenics, push-ups, dips, lunges, core bracing drills.",
                      },
                    ].map((item) => {
                      const isSelected = formData.equipment === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              equipment: item.title as QuizPayload["equipment"],
                            })
                          }
                          className={`p-6 rounded-[2px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div>
                            <div className="font-display font-bold text-xl text-[#F2EFE9] uppercase mb-2">
                              {item.title}
                            </div>
                            <p className="font-body text-xs text-[#9DA3AC] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-[#2D3139] font-mono text-[10px] text-[#6B7178]">
                            {isSelected ? "✓ SELECTED" : "SELECT"}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 6: DIET PREFERENCE */}
              {currentStep === 6 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 6 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      WHAT IS YOUR DIETARY PREFERENCE?
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Curates your protein synthesis sources and sample meal macro benchmarks.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Vegetarian",
                        desc: "Paneer, Greek yogurt, lentils, legumes, whey protein, tofu, nuts & seeds.",
                      },
                      {
                        title: "Non-Vegetarian",
                        desc: "Chicken breast, fish, eggs, paneer, whey, lean red meats, dairy.",
                      },
                      {
                        title: "Eggetarian",
                        desc: "Whole eggs, egg whites, paneer, dairy, legumes, grains & nuts.",
                      },
                      {
                        title: "Vegan",
                        desc: "Firm tofu, edamame, lentils, plant protein powders, hemp seeds, quinoa.",
                      },
                    ].map((item) => {
                      const isSelected = formData.dietPreference === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              dietPreference: item.title as QuizPayload["dietPreference"],
                            })
                          }
                          className={`p-5 rounded-[2px] border text-left transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#22252B] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.25)]"
                              : "bg-[#1D2025] border-[#2D3139] hover:border-[#444A56]"
                          }`}
                        >
                          <div className="font-display font-bold text-xl text-[#F2EFE9] uppercase mb-1">
                            {item.title}
                          </div>
                          <p className="font-body text-xs text-[#9DA3AC]">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 7: BIOMETRICS */}
              {currentStep === 7 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#FF5A1F] font-bold uppercase tracking-widest">
                      QUESTION 7 OF 7
                    </span>
                    <h2 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9]">
                      ENTER YOUR BIOMETRICS
                    </h2>
                    <p className="font-body text-xs text-[#9DA3AC]">
                      Used for precise Mifflin-St Jeor Basal Metabolic Rate (BMR) & daily calorie targets.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Biological Sex */}
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-2">
                        Biological Sex *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {["Male", "Female"].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                sex: s as QuizPayload["sex"],
                              })
                            }
                            className={`py-3 text-center font-mono text-xs font-bold uppercase tracking-wider rounded-[2px] border transition-colors ${
                              formData.sex === s
                                ? "bg-[#FF5A1F] text-white border-[#FF5A1F]"
                                : "bg-[#1D2025] text-[#9DA3AC] border-[#2D3139] hover:border-[#444A56]"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Age */}
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-2">
                        Age (Years) *
                      </label>
                      <input
                        type="number"
                        min="16"
                        max="85"
                        required
                        value={formData.age}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            age: parseInt(e.target.value) || 25,
                          })
                        }
                        className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm font-mono text-[#F2EFE9]"
                      />
                    </div>

                    {/* Height in CM */}
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-2">
                        Height (in cm) *
                      </label>
                      <input
                        type="number"
                        min="120"
                        max="230"
                        required
                        value={formData.height}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            height: parseInt(e.target.value) || 175,
                          })
                        }
                        className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm font-mono text-[#F2EFE9]"
                      />
                    </div>

                    {/* Weight in KG */}
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-2">
                        Body Weight (in kg) *
                      </label>
                      <input
                        type="number"
                        min="40"
                        max="200"
                        required
                        value={formData.weight}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            weight: parseInt(e.target.value) || 75,
                          })
                        }
                        className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm font-mono text-[#F2EFE9]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Quiz Navigation Buttons */}
              <div className="mt-10 pt-6 border-t border-[#2D3139] flex items-center justify-between gap-4">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 px-5 py-3 bg-[#22252B] hover:bg-[#2A2D33] text-[#9DA3AC] hover:text-[#F2EFE9] font-mono text-xs uppercase tracking-wider font-bold rounded-[2px] border border-[#373C44] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-white font-mono text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_20px_-3px_rgba(255,90,31,0.5)] transition-all cursor-pointer ml-auto"
                >
                  <span>{currentStep === 7 ? "Generate Plan Blueprint" : "Next Question"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RESULTS TEASER SCREEN */}
        {planResult && !loading && (
          <div ref={cardRef} className="space-y-12 animate-in fade-in duration-300">
            {/* Header Result Summary */}
            <div className="steel-card p-6 sm:p-8 rounded-[2px] border border-[#FF5A1F]/60 bg-gradient-to-r from-[#1D2025] via-[#16181C] to-[#22252B]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#22252B] border border-[#FF5A1F]/40 rounded-[2px] text-xs font-mono text-[#FF5A1F] mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>CUSTOM BLUEPRINT CALIBRATED</span>
                  </div>
                  <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#F2EFE9]">
                    YOUR PREVIEW FOR <span className="text-[#FF5A1F]">{planResult.userSummary.goal}</span>
                  </h2>
                  <p className="font-mono text-xs text-[#9DA3AC] mt-1">
                    {planResult.userSummary.experience} Level • {planResult.userSummary.daysPerWeek} Days/Wk • {planResult.userSummary.muscleFocus} Focus • {planResult.userSummary.dietPreference}
                  </p>
                </div>

                <button
                  onClick={handleRetake}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#22252B] hover:bg-[#2A2D33] text-[#9DA3AC] hover:text-[#F2EFE9] font-mono text-xs uppercase tracking-wider rounded-[2px] border border-[#373C44] transition-colors cursor-pointer self-start md:self-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>Retake Assessment</span>
                </button>
              </div>
            </div>

            {/* 1. METABOLIC COMMAND CENTER (Mifflin-St Jeor Targets) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#FF5A1F]" />
                <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-[#F2EFE9]">
                  DAILY METABOLIC & MACRO TARGETS
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Target Calories */}
                <div className="steel-card p-5 rounded-[2px] border border-[#2D3139]">
                  <div className="font-mono text-xs text-[#9DA3AC] uppercase mb-1">
                    TARGET DAILY CALORIES
                  </div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#FF5A1F]">
                    {planResult.nutritionTarget.targetCalories} <span className="text-xs text-[#F2EFE9]">KCAL</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6B7178] mt-2">
                    BMR: {planResult.nutritionTarget.bmr} kcal • TDEE: {planResult.nutritionTarget.tdee} kcal
                  </div>
                </div>

                {/* Protein */}
                <div className="steel-card p-5 rounded-[2px] border border-[#2D3139]">
                  <div className="font-mono text-xs text-[#9DA3AC] uppercase mb-1">
                    PROTEIN GOAL
                  </div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#F2EFE9]">
                    {planResult.nutritionTarget.proteinGrams} <span className="text-xs text-[#FF5A1F]">G/DAY</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6B7178] mt-2">
                    ~2.0g per kg bodyweight for lean synthesis
                  </div>
                </div>

                {/* Carbohydrates */}
                <div className="steel-card p-5 rounded-[2px] border border-[#2D3139]">
                  <div className="font-mono text-xs text-[#9DA3AC] uppercase mb-1">
                    CARBOHYDRATES
                  </div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#F2EFE9]">
                    {planResult.nutritionTarget.carbGrams} <span className="text-xs text-[#FF5A1F]">G/DAY</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6B7178] mt-2">
                    Primary glycogen fueling for heavy sets
                  </div>
                </div>

                {/* Healthy Fats */}
                <div className="steel-card p-5 rounded-[2px] border border-[#2D3139]">
                  <div className="font-mono text-xs text-[#9DA3AC] uppercase mb-1">
                    HEALTHY FATS
                  </div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#F2EFE9]">
                    {planResult.nutritionTarget.fatGrams} <span className="text-xs text-[#FF5A1F]">G/DAY</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6B7178] mt-2">
                    ~25% energy for hormone synthesis
                  </div>
                </div>
              </div>
            </div>

            {/* 2. DAY 1 WORKOUT PREVIEW */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-[#FF5A1F]" />
                  <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-[#F2EFE9]">
                    DAY 1 WORKOUT BLUEPRINT PREVIEW
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#9DA3AC] hidden sm:inline">
                  {planResult.day1Workout.length} Calibrated Movements
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {planResult.day1Workout.map((ex, i) => (
                  <div
                    key={ex.name + i}
                    className="steel-card p-6 rounded-[2px] border border-[#2D3139] hover:border-[#FF5A1F] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-[#FF5A1F]/20 text-[#FF5A1F] font-mono text-xs font-bold flex items-center justify-center border border-[#FF5A1F]/40">
                          {i + 1}
                        </span>
                        <h4 className="font-display font-bold text-2xl uppercase text-[#F2EFE9]">
                          {ex.name}
                        </h4>
                        <span className="px-2 py-0.5 bg-[#22252B] text-[#FF5A1F] border border-[#373C44] rounded-[2px] font-mono text-[10px] uppercase font-bold">
                          {ex.muscle}
                        </span>
                      </div>
                      <p className="font-body text-xs sm:text-sm text-[#B8B2A7] leading-relaxed">
                        {ex.instructions}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-[#2D3139] pt-3 md:pt-0 md:pl-6 flex-shrink-0">
                      <div className="text-left md:text-right">
                        <div className="font-mono text-xs text-[#9DA3AC] uppercase">
                          PROTOCOL
                        </div>
                        <div className="font-mono text-sm font-bold text-[#F2EFE9]">
                          {ex.sets} × {ex.reps}
                        </div>
                      </div>
                      <div className="px-2.5 py-1 bg-[#16181C] border border-[#2D3139] rounded font-mono text-[10px] text-[#6B7178]">
                        {ex.difficulty}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. SAMPLE FOOD SUGGESTIONS (API Ninjas Nutrition) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#FF5A1F]" />
                <h3 className="font-display font-bold text-2xl uppercase tracking-wider text-[#F2EFE9]">
                  SAMPLE FUELING COMPONENTS ({planResult.userSummary.dietPreference})
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {planResult.sampleFoods.map((food, idx) => (
                  <div
                    key={food.name + idx}
                    className="steel-card p-5 rounded-[2px] border border-[#2D3139] flex items-center justify-between"
                  >
                    <div>
                      <div className="font-display font-bold text-xl uppercase text-[#F2EFE9]">
                        {food.name}
                      </div>
                      <div className="font-mono text-xs text-[#9DA3AC] mt-0.5">
                        Serving: {food.servingSize} • {food.calories} kcal
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs space-y-0.5">
                      <div className="text-[#FF5A1F] font-bold">
                        {food.proteinGrams}g Protein
                      </div>
                      <div className="text-[#6B7178] text-[10px]">
                        {food.carbsGrams}g C • {food.fatGrams}g F
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. LOCKED FULL 4-WEEK PROGRAM & MEAL MATRIX */}
            <div className="relative rounded-[2px] border-2 border-dashed border-[#FF5A1F]/40 overflow-hidden bg-[#16181C] p-8 sm:p-12">
              {/* Blurred Placeholder Schedule Underneath */}
              <div className="filter blur-md select-none pointer-events-none opacity-30 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="p-4 bg-[#22252B] rounded border border-[#2D3139]">
                    <div className="font-mono text-xs text-[#FF5A1F] font-bold">WEEK 1</div>
                    <div className="font-bold text-sm">NEUROMUSCULAR BASE</div>
                    <div className="text-xs text-[#9DA3AC]">Volume Accretion & Bar Path Calibration</div>
                  </div>
                  <div className="p-4 bg-[#22252B] rounded border border-[#2D3139]">
                    <div className="font-mono text-xs text-[#FF5A1F] font-bold">WEEK 2</div>
                    <div className="font-bold text-sm">PROGRESSIVE OVERLOAD</div>
                    <div className="text-xs text-[#9DA3AC]">+2.5kg Load Increments & RPE Tracking</div>
                  </div>
                  <div className="p-4 bg-[#22252B] rounded border border-[#2D3139]">
                    <div className="font-mono text-xs text-[#FF5A1F] font-bold">WEEK 3</div>
                    <div className="font-bold text-sm">PEAK INTENSITY BLOCK</div>
                    <div className="text-xs text-[#9DA3AC]">Lactate Threshold & Heavy Singles</div>
                  </div>
                  <div className="p-4 bg-[#22252B] rounded border border-[#2D3139]">
                    <div className="font-mono text-xs text-[#FF5A1F] font-bold">WEEK 4</div>
                    <div className="font-bold text-sm">DELOAD & PR TESTING</div>
                    <div className="text-xs text-[#9DA3AC]">Supercompensation & 1RM PR Test</div>
                  </div>
                </div>

                <div className="p-4 bg-[#22252B] rounded border border-[#2D3139]">
                  <div className="font-bold text-sm">FULL 28-DAY NUTRITION & MACRO SPLIT SCHEDULE</div>
                  <div className="text-xs text-[#9DA3AC]">Complete Indian meal plans, pre/intra-workout carb timing, and micronutrient protocol.</div>
                </div>
              </div>

              {/* Locked Overlay Box */}
              <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 space-y-5">
                <div className="w-14 h-14 bg-[#22252B] border-2 border-[#FF5A1F] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,90,31,0.6)]">
                  <Lock className="w-6 h-6 text-[#FF5A1F]" />
                </div>

                <div className="max-w-md space-y-2">
                  <h4 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F2EFE9]">
                    UNLOCK YOUR FULL 4-WEEK PROGRAM & MEAL BREAKDOWN
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-[#B8B2A7]">
                    Access your complete week-by-week progressive overload schedule, customized RPE target sheets, full meal plans, and direct coach review.
                  </p>
                </div>

                {/* Main Conversion CTA */}
                <div className="space-y-2.5">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-3 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-white font-mono text-sm uppercase tracking-wider font-bold px-8 py-4 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_30px_rgba(255,90,31,0.6)] transition-all cursor-pointer group"
                  >
                    <span>Unlock Your Full Plan — Choose a Membership</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <p className="font-mono text-[11px] text-[#9DA3AC]">
                    Pick a plan below — we&apos;ll build out your complete week-by-week program after signup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
