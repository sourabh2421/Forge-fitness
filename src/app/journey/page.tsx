import type { Metadata } from "next";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Our Journey | Forge Fitness Co.",
  description:
    "Explore the 8-year evolution of Forge Fitness Co. From a 600 sq ft hardware store garage in 2016 to an 8,000 sq ft industrial strength facility.",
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
