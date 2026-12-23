/**
 * Single source of truth for the gym's public contact details.
 *
 * The phone number below is the one already published on the site
 * (StickyTrialCTA tel: links, ContactSection, /contact metadata).
 * To point leads at a different WhatsApp number, set
 * NEXT_PUBLIC_GYM_WHATSAPP_NUMBER (digits only, with country code,
 * e.g. 919876543210) — see .env.example. No email address is
 * published anywhere in this repo, so forms use WhatsApp, not mailto.
 */
const DEFAULT_WHATSAPP_NUMBER = "919958881636";

export const siteConfig = {
  gymName: "One Country Fitness",
  /** Display format, as already shown in ContactSection. */
  phoneDisplay: "099588 81636",
  /** Digits only, with country code — the format wa.me expects. */
  whatsappNumber:
    process.env.NEXT_PUBLIC_GYM_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    DEFAULT_WHATSAPP_NUMBER,
  address:
    "C2, 1st & 2nd Floor, Sector 14A, Block A, Vasundhara, Ghaziabad 201012",
} as const;

export const telHref = `tel:+${siteConfig.whatsappNumber}`;

/** WhatsApp deep link with a pre-filled message the visitor sends. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
