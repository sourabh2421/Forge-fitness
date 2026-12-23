"use client";

import { useState } from "react";
import { MapPin, Clock, Navigation, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function ContactSection() {
  const { openModal } = useTrialModal();
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Facility Tour & Membership Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend/email is configured, so the inquiry is handed to the
    // gym over WhatsApp: open a pre-filled chat the visitor sends.
    const url = whatsappLink(
      [
        `Hi One Country Fitness! ${contactForm.subject}.`,
        "",
        `Name: ${contactForm.name}`,
        `Phone: ${contactForm.phone}`,
        `Email: ${contactForm.email}`,
        "",
        contactForm.message,
      ].join("\n")
    );
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#16181C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* COMPLIMENTARY PASS CALLOUT BANNER */}
        <div className="steel-card p-8 sm:p-12 rounded-[2px] border-2 border-[#FF5A1F] relative overflow-hidden bg-gradient-to-r from-[#1D2025] via-[#16181C] to-[#22252B]">
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#22252B] border border-[#FF5A1F]/40 rounded-[2px]">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-ping" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
                  TRY THE FLOOR BEFORE COMMITTING
                </span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#F2EFE9] leading-none">
                CLAIM YOUR <span className="text-[#FF5A1F]">3-DAY COMPLIMENTARY PASS</span>
              </h2>

              <p className="font-body text-sm sm:text-base text-[#B8B2A7] leading-relaxed">
                Experience group classes (Yoga, Zumba, Bhangra), modern free weights, cardio machines, and knowledgeable trainers. No high-pressure sales pitch. Just honest fitness.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto flex-shrink-0">
              <button
                onClick={() => openModal("Final CTA Banner: 3-Day Pass")}
                className="flex items-center justify-center gap-3 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-[#F2EFE9] font-mono text-sm uppercase tracking-wider font-bold px-8 py-4 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_25px_-3px_rgba(255,90,31,0.6)] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Get Your Free Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-[#9DA3AC] justify-center">
                <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
                <span>Instant Digital Delivery • Immediate Activation</span>
              </div>
            </div>
          </div>
        </div>

        {/* FACILITY DETAILS & CONTACT FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Hours, Location, Dark Map Canvas */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#22252B] border border-[#373C44] rounded-[2px] mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F] font-bold">
                  FACILITY HEADQUARTERS
                </span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#F2EFE9]">
                VISIT ONE COUNTRY FITNESS
              </h3>
              <p className="font-body text-sm text-[#9DA3AC] mt-1">
                Located in Sector 14, Vasundhara, Ghaziabad. Convenient access from major areas of Vasundhara and the NCR.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="steel-card p-5 rounded-[2px]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF5A1F] mb-2 font-bold">
                  <Clock className="w-4 h-4" />
                  <span>OPERATING HOURS</span>
                </div>
                <div className="font-mono text-xs text-[#F2EFE9] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#9DA3AC]">Mon – Sat:</span>
                    <span>6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9DA3AC]">Sunday:</span>
                    <span>7:00 AM – 9:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="steel-card p-5 rounded-[2px]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF5A1F] mb-2 font-bold">
                  <Navigation className="w-4 h-4" />
                  <span>ADDRESS & CONTACT</span>
                </div>
                <div className="font-mono text-xs text-[#F2EFE9] space-y-1">
                  <p className="text-[#F2EFE9]">C2, 1st & 2nd Floor, Sector 14A</p>
                  <p className="text-[#9DA3AC]">Block A, Sector 14, Vasundhara</p>
                  <p className="text-[#9DA3AC]">Ghaziabad, Uttar Pradesh 201012</p>
                  <p className="text-[#FF5A1F] pt-1 font-bold">{siteConfig.phoneDisplay}</p>
                </div>
              </div>
            </div>

            {/* Industrial Dark Radar Map Canvas */}
            <div className="steel-card p-4 rounded-[2px] relative overflow-hidden bg-[#101215] border border-[#2D3139]">
              <div className="h-64 w-full bg-[#16181C] rounded-[2px] relative flex items-center justify-center border border-[#2D3139] steel-grid-pattern">
                <div className="w-48 h-48 rounded-full border border-[#FF5A1F]/20 flex items-center justify-center animate-pulse">
                  <div className="w-24 h-24 rounded-full border border-[#FF5A1F]/30 flex items-center justify-center">
                    <div className="w-10 h-10 bg-[#FF5A1F] rounded-full flex items-center justify-center text-black font-bold shadow-[0_0_20px_rgba(255,90,31,0.8)]">
                      <MapPin className="w-6 h-6 text-black fill-current" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-2 border border-[#2D3139] rounded-[2px] text-[11px] font-mono">
                  <span className="text-[#FF5A1F] font-bold block">ONE COUNTRY FITNESS • VASUNDHARA</span>
                  <span className="text-[#9DA3AC]">C2, Sector 14A, Block A, Ghaziabad 201012</span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`One Country Fitness, ${siteConfig.address}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 bg-[#22252B] hover:bg-[#2A2D33] text-[#F2EFE9] text-[11px] font-mono px-3 py-1.5 border border-[#373C44] rounded-[2px] flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Maps</span>
                  <ArrowRight className="w-3 h-3 text-[#FF5A1F]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Coach Inquiry Form */}
          <div className="lg:col-span-6 steel-card p-7 sm:p-9 rounded-[2px] border border-[#2D3139]">
            <div className="mb-6 pb-4 border-b border-[#2D3139]">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F2EFE9]">
                DIRECT COACH INQUIRY
              </h3>
              <p className="font-body text-xs text-[#9DA3AC] mt-1">
                Have specific coaching questions, powerlifting meet prep queries, or corporate partnership requests?
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Vikram Malhotra"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    className="w-full bg-[#16181C] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vikram@domain.com"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      className="w-full bg-[#16181C] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98112 34567"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, phone: e.target.value })
                      }
                      className="w-full bg-[#16181C] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                    Inquiry Subject
                  </label>
                  <select
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    className="w-full bg-[#16181C] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3 text-sm text-[#F2EFE9]"
                  >
                    <option value="Facility Tour & Membership Inquiry">Facility Tour & Membership Inquiry</option>
                    <option value="1-on-1 Personal Coaching Availability">1-on-1 Personal Coaching Availability</option>
                    <option value="Powerlifting & Meet Prep">Powerlifting & Meet Prep</option>
                    <option value="Drop-In Pass for Traveling Lifter">Drop-In Pass for Traveling Lifter</option>
                    <option value="Corporate / Team Rates">Corporate / Team Rates</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                    Message / Training Background
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your current training background, goals, or any questions..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    className="w-full bg-[#16181C] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3.5 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#FF5A1F] hover:bg-[#E04812] text-white font-mono text-xs uppercase tracking-wider font-bold rounded-[2px] transition-all shadow-[0_0_20px_-3px_rgba(255,90,31,0.5)] cursor-pointer"
                >
                  Send Inquiry via WhatsApp
                </button>
                <p className="text-center font-mono text-[11px] text-[#6B7178]">
                  Opens WhatsApp with your inquiry pre-filled — press Send
                  there so the gym receives it.
                </p>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 bg-[#FF5A1F]/20 border border-[#FF5A1F] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#FF5A1F]" />
                </div>
                <h4 className="font-display font-bold text-2xl text-[#F2EFE9] uppercase">
                  ALMOST THERE
                </h4>
                <p className="font-body text-sm text-[#9DA3AC] max-w-sm mx-auto">
                  Thank you, <span className="text-[#F2EFE9] font-semibold">{contactForm.name}</span>. WhatsApp should have opened with your inquiry pre-filled — press Send there so the gym receives it, and they can reply on WhatsApp or phone.
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs font-mono text-[#FF5A1F] underline pt-2"
                  >
                    WhatsApp didn&apos;t open? Tap here to send your inquiry
                  </a>
                )}
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono text-[#FF5A1F] underline pt-2"
                >
                  Send another inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
