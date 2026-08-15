import type { Metadata } from "next";
import { Testimonials } from "@/components/Testimonials";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Lifter Stories & Testimonials | Forge Fitness Co.",
  description:
    "Real stories, verified PR achievements, and transformational journeys from the members who train daily on the platforms of Forge Fitness Co.",
};

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#101215]">
      <Testimonials isTeaser={false} />
      <SectionCTA
        source="Testimonials Page: Section CTA"
        headline="YOUR STORY STARTS ON DAY ONE."
        subline="Every PR you just read began with a single session. Claim your 3-day complimentary pass and write the first chapter of yours."
        showPricing={true}
        showPlanBuilder={true}
      />
    </main>
  );
}
