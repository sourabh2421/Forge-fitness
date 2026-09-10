import type { Metadata } from "next";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Our Journey | One Country Fitness, Vasundhara",
  description:
    "Learn the story of One Country Fitness — how we built a premium fitness community in Vasundhara, Ghaziabad with modern equipment, expert trainers, and a motivating atmosphere.",
};

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-[#101215]">
      <JourneyTimeline />
      <SectionCTA
        source="Journey Page: Section CTA"
        headline="EVERY GREAT JOURNEY STARTS WITH ONE SESSION."
        subline="8 years of forging strength under iron — come see what the platform feels like for yourself. 3-day complimentary pass, no card required."
        showPricing={true}
        showPlanBuilder={true}
      />
    </main>
  );
}
