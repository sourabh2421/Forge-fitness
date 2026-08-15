import type { Metadata } from "next";
import { Programs } from "@/components/Programs";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Programs & Classes | Forge Fitness Co.",
  description:
    "Explore our 6 periodized training disciplines: Heavy Iron Powerlifting, Forged Conditioning (HIIT), Tactical Ergs, 1-on-1 Coaching, Joint Mobility, and Performance Nutrition.",
};

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-[#101215]">
      <Programs isTeaser={false} />
      <SectionCTA
        source="Programs Page: Section CTA"
        headline="CHOOSE YOUR DISCIPLINE. CLAIM YOUR PASS."
        subline="6 training systems, one platform. Try any or all of them free for 3 days — no card, no contract, just iron."
        showPricing={true}
        showPlanBuilder={true}
      />
    </main>
  );
}
