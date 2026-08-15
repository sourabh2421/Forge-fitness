import type { Metadata } from "next";
import { Pricing } from "@/components/Pricing";
import { CurrentOffers } from "@/components/CurrentOffers";
import { SectionCTA } from "@/components/SectionCTA";

export const metadata: Metadata = {
  title: "Membership Pricing & Offers | Forge Fitness Co.",
  description:
    "Transparent Indian pricing in ₹ (INR) for Basic, Pro, and Elite tiers. No hidden initiation fees, 14-day money-back guarantee, and seasonal membership discounts.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#16181C]">
      {/* Full Membership Pricing Section */}
      <Pricing />

      {/* Current Offers Showcase */}
      <CurrentOffers isTeaser={false} />

      {/* Closing CTA: Try before you buy */}
      <SectionCTA
        source="Pricing Page: Section CTA"
        headline="NOT SURE YET? TRY THE FLOOR FIRST."
        subline="Walk in, lift heavy, and decide after 3 sessions — not before. No card, no contract, no pressure."
        showPlanBuilder={true}
      />
    </main>
  );
}
