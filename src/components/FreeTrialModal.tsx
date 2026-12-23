"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, QrCode, ShieldCheck, User, Mail, Phone, ArrowRight } from "lucide-react";
import { useTrialModal } from "@/context/TrialModalContext";
import { whatsappLink } from "@/lib/site-config";

export function FreeTrialModal() {
  const { isOpen, closeModal, initialSelection } = useTrialModal();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "Intermediate (1-3 Years)",
    interest: initialSelection || "Heavy Iron / Barbell Strength",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passId, setPassId] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Sync interest field when modal is opened with a different selection
  // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing derived state from context prop change
  useEffect(() => {
    if (initialSelection) {
      setFormData((prev) => ({ ...prev, interest: initialSelection }));
    }
  }, [initialSelection]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `OCF-IN-${Math.floor(100000 + Math.random() * 900000)}`;
    // No backend/email is configured, so the lead is handed to the gym
    // over WhatsApp: open a pre-filled chat the visitor presses Send on.
    const url = whatsappLink(
      [
        "Hi One Country Fitness! I'd like to claim the 3-day complimentary pass.",
        "",
        `Name: ${formData.name}`,
        `Phone: ${formData.phone}`,
        `Email: ${formData.email}`,
        `Experience: ${formData.experience}`,
        `Interested in: ${formData.interest}`,
        `Pass reference: ${generatedId}`,
      ].join("\n")
    );
    setPassId(generatedId);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      experience: "Intermediate (1-3 Years)",
      interest: "Heavy Iron / Barbell Strength",
    });
    closeModal();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop click handler */}
      <div className="absolute inset-0" onClick={handleReset} />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#16181C] border-2 border-[#FF5A1F] rounded-[2px] shadow-[0_0_50px_rgba(255,90,31,0.3)] z-10 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 bg-[#1D2025] border-b border-[#2D3139] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#FF5A1F] rounded-full animate-pulse" />
            <span className="font-display font-black text-xl uppercase tracking-wider text-[#F2EFE9]">
              CLAIM 3-DAY COMPLIMENTARY PASS
            </span>
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 text-[#9DA3AC] hover:text-[#F2EFE9] hover:bg-[#22252B] rounded-[2px] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3.5 bg-[#1D2025] border border-[#2D3139] rounded-[2px] text-xs font-mono text-[#9DA3AC] flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#FF5A1F] flex-shrink-0" />
                <span>
                  Zero obligation. No credit card required. Includes full floor & class access for 72 hours.
                </span>
              </div>

              {/* Full Name */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6B7178] absolute left-3 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Aditya Roy"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 pl-10 pr-3 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#6B7178] absolute left-3 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="athlete@forge.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 pl-10 pr-3 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#6B7178] absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98112 34567"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 pl-10 pr-3 text-sm text-[#F2EFE9] placeholder-[#6B7178]"
                    />
                  </div>
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                  Lifting / Training Experience
                </label>
                <select
                  value={formData.experience}
                  onChange={(e) =>
                    setFormData({ ...formData, experience: e.target.value })
                  }
                  className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3 text-sm text-[#F2EFE9]"
                >
                  <option value="Beginner (Under 1 Year)">Beginner (Under 1 Year)</option>
                  <option value="Intermediate (1-3 Years)">Intermediate (1-3 Years)</option>
                  <option value="Advanced Lifter (3+ Years)">Advanced Lifter (3+ Years)</option>
                  <option value="Competitive Athlete / Powerlifter">Competitive Athlete / Powerlifter</option>
                </select>
              </div>

              {/* Selected Track */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#9DA3AC] mb-1.5">
                  Selected Track / Tier
                </label>
                <input
                  type="text"
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                  className="w-full bg-[#1D2025] border border-[#2D3139] focus:border-[#FF5A1F] focus:outline-none rounded-[2px] py-3 px-3 text-sm text-[#F2EFE9]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-4 flex items-center justify-center gap-2 bg-[#FF5A1F] hover:bg-[#E04812] active:scale-[0.98] text-[#F2EFE9] font-mono text-sm uppercase tracking-wider font-bold py-4 rounded-[2px] border border-[#FF5A1F] shadow-[0_0_20px_-3px_rgba(255,90,31,0.5)] transition-all cursor-pointer"
              >
                <span>Send via WhatsApp &amp; Get Pass Reference</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center font-mono text-[11px] text-[#6B7178]">
                Opens WhatsApp with your details pre-filled — press Send there
                so the gym receives your request.
              </p>
            </form>
          ) : (
            /* Pass Confirmation */
            <div className="space-y-6 text-center py-2 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-[#FF5A1F]/20 border-2 border-[#FF5A1F] rounded-[2px] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#FF5A1F]" />
              </div>

              <div>
                <h4 className="font-display font-black text-3xl uppercase tracking-tight text-[#F2EFE9] mb-1">
                  YOU&apos;RE ON THE PLATFORM, {formData.name.toUpperCase()}!
                </h4>
                <p className="font-body text-sm text-[#B8B2A7] max-w-md mx-auto">
                  WhatsApp should have opened with your details pre-filled —
                  press <span className="text-[#F2EFE9] font-semibold">Send</span> there
                  so the gym receives your request. Your pass is confirmed
                  once the gym replies; quote the reference below.
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono text-xs text-[#FF5A1F] underline pt-2"
                  >
                    WhatsApp didn&apos;t open? Tap here to send your request
                  </a>
                )}
              </div>

              {/* Digital Pass Badge */}
              <div className="steel-card p-6 rounded-[2px] border-2 border-[#FF5A1F] text-left relative overflow-hidden bg-gradient-to-br from-[#22252B] to-[#16181C]">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2D3139]">
                  <div className="font-display font-black text-xl text-[#F2EFE9] tracking-wider">
                    ONE COUNTRY <span className="text-[#FF5A1F]">FITNESS PASS</span>
                  </div>
                  <span className="font-mono text-xs text-[#22C55E] bg-[#16181C] px-2 py-0.5 rounded border border-[#22C55E]/40 font-bold">
                    PENDING CONFIRMATION
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-4">
                  <div>
                    <span className="text-[#6B7178] block">ATHLETE:</span>
                    <span className="text-[#F2EFE9] font-bold text-sm">{formData.name}</span>
                  </div>
                  <div>
                    <span className="text-[#6B7178] block">PASS ID:</span>
                    <span className="text-[#FF5A1F] font-bold text-sm">{passId}</span>
                  </div>
                  <div>
                    <span className="text-[#6B7178] block">FACILITY:</span>
                    <span className="text-[#F2EFE9]">VASUNDHARA, GHAZIABAD</span>
                  </div>
                  <div>
                    <span className="text-[#6B7178] block">HOURS:</span>
                    <span className="text-[#F2EFE9]">6:00 AM – 10:00 PM</span>
                  </div>
                </div>

                <div className="p-3 bg-[#16181C] border border-[#2D3139] rounded flex items-center justify-between">
                  <div className="text-[11px] font-mono text-[#9DA3AC]">
                    Show this reference at reception once the gym confirms on WhatsApp.
                  </div>
                  <QrCode className="w-8 h-8 text-[#FF5A1F]" />
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 bg-[#22252B] hover:bg-[#2A2D33] text-[#F2EFE9] font-mono text-xs uppercase tracking-wider font-bold rounded-[2px] border border-[#373C44] transition-colors cursor-pointer"
              >
                Close & Return To Site
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
