/**
 * Shared company + brand constants used across transactional email templates.
 * Colours mirror the site palette in globals.css. Email clients don't load web
 * fonts or CSS classes reliably, so templates use these hex values inline.
 */

import { WHATSAPP_HREF, WHATSAPP_LABEL } from "@/lib/contact";

/**
 * Contact fields are refreshed from Admin → Site Settings by
 * `loadCompanyContact()` before an email or PDF is generated.
 */
export const COMPANY = {
  name: "Bandhan Tours",
  tagline: "Where Colours Come Alive",
  email: "info@bandhantours.com",
  phoneLabel: "+91 94223 32610",
  phoneHref: "tel:+919422332610",
  whatsappLabel: WHATSAPP_LABEL,
  whatsappHref: WHATSAPP_HREF,
  address: "226, Lodha Supremus Tower 2, Road No. 22, Wagle Industrial Estate, Thane West – 400604",
  website: "https://bandhantours.com",
  hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
};

export const BRAND = {
  primary: "#07203c",
  primaryLight: "#123358",
  accent: "#fe4f4f",
  accentDark: "#e03232",
  gold: "#FED14F",
  goldDark: "#DCA311",
  sand: "#FBF9F6",
  sandBg: "#FAF7F2",
  foreground: "#1E252D",
  muted: "#5F6C7D",
  light: "#94A3B8",
  border: "#E7E2DA",
  white: "#FFFFFF",
} as const;

/** Escape user-supplied text so it can't break or inject into the email HTML. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
