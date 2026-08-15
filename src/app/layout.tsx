import type { Metadata } from "next";
import { Big_Shoulders, Manrope, Space_Mono } from "next/font/google";
import "./globals.css";
import { TrialModalProvider } from "@/context/TrialModalContext";
import { BarbellScrollIndicator } from "@/components/BarbellScrollIndicator";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FreeTrialModal } from "@/components/FreeTrialModal";
import { StickyTrialCTA } from "@/components/StickyTrialCTA";
import { Agentation } from "agentation";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Forge Fitness Co. | Strength Is Built, Not Born",
  description:
    "An industrial strength training facility forged in iron and chalk. Elite strength coaching, functional group classes, Olympic lifting, and performance conditioning in our 8,000 sq ft facility.",
  keywords: [
    "Forge Fitness Co",
    "Strength Training",
    "Powerlifting Gym",
    "Olympic Weightlifting",
    "HIIT & Conditioning",
    "Personal Coaching",
    "Industrial Gym India",
  ],
  authors: [{ name: "Forge Fitness Co." }],
  openGraph: {
    title: "Forge Fitness Co. | Strength Is Built, Not Born",
    description:
      "Heavy iron, calibrated plates, and coaches who lift alongside you. Claim your 3-day complimentary pass today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bigShoulders.variable} ${manrope.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#16181C] text-[#F2EFE9] font-body selection:bg-[#FF5A1F] selection:text-white min-h-screen flex flex-col antialiased overflow-x-hidden"
      >
        <TrialModalProvider>
          {/* Signature Metric Barbell Scroll Progress */}
          <BarbellScrollIndicator />

          {/* Shared Navigation Header */}
          <Navbar />

          {/* Page Content with adequate top breathing room */}
          <div className="flex-1 flex flex-col pt-20 sm:pt-24">
            {children}
          </div>

          {/* Shared Industrial Footer */}
          <Footer />

          {/* Global Free Trial Modal */}
          <FreeTrialModal />

          {/* Site-wide Sticky / Floating CTA (desktop beacon + mobile bottom bar) */}
          <StickyTrialCTA />

          {/* Visual Feedback Toolbar for Development */}
          {process.env.NODE_ENV === "development" && <Agentation />}
        </TrialModalProvider>
      </body>
    </html>
  );
}
