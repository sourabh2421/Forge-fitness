import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Facility Location & Contact | Forge Fitness Co.",
  description:
    "Visit our 8,000 sq ft industrial facility. Open 5:00 AM – 11:00 PM with 40 dedicated on-site parking stalls. Direct coach inquiry and tour booking.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#16181C]">
      <ContactSection />
    </main>
  );
}
