import type { Metadata } from "next";
import { Trainers } from "@/components/Trainers";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Coaching Staff & Pedigree | Forge Fitness Co.",
  description:
    "Meet the elite strength coaches at Forge Fitness Co. Holding CSCS, Sports Science degrees, and competitive national powerlifting & weightlifting records in India.",
};

export default function TrainersPage() {
  return (
    <main className="min-h-screen bg-[#16181C]">
      <Trainers />
      <SectionCTA
        source="Trainers Page: Section CTA"
        headline="TRAIN UNDER THE BEST IN THE BUSINESS."
        subline="Coach-led. Platform-built. 3 complimentary sessions with full access to our coaching staff — walk in with zero commitment."
        showPricing={true}
        showPlanBuilder={true}
      />
    </main>
  );
}
