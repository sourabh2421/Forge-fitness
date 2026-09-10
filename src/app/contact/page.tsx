import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Location & Contact | One Country Fitness, Vasundhara",
  description:
    "Visit One Country Fitness at C2, 1st & 2nd Floor, Sector 14A, Block A, Vasundhara, Ghaziabad 201012. Open from 6 AM daily. Call us: 099588 81636.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#16181C]">
      <ContactSection />
    </main>
  );
}
