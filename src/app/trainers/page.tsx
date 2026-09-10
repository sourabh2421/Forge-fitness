import type { Metadata } from "next";
import { Trainers } from "@/components/Trainers";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Our Trainers & Coaches | One Country Fitness",
  description:
    "Meet the knowledgeable, supportive trainers at One Country Fitness, Vasundhara Ghaziabad. Expert guidance on form, technique, and personalised fitness goals.",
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
