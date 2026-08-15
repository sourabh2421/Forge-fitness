import { Hero } from "@/components/Hero";
import { WhyFitness } from "@/components/WhyFitness";
import { Programs } from "@/components/Programs";
import { CurrentOffers } from "@/components/CurrentOffers";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Condensed Why Fitness Matters (Curated Teaser) */}
      <WhyFitness isTeaser={true} />

      {/* 3. Programs Preview (3 featured disciplines with 'Explore All' link) */}
      <Programs isTeaser={true} />

      {/* 4. Current Offers Spotlight (Teaser Strip) */}
      <CurrentOffers isTeaser={true} />

      {/* 5. Lifter Stories Teaser (2 authentic reviews) */}
      <Testimonials isTeaser={true} />

      {/* 6. Final CTA / 3-Day Complimentary Pass Banner */}
      <ContactSection />
    </main>
  );
}
