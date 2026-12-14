import type { Enquiry } from "@/lib/admin/types";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params: Record<string, string>) => void;
  }
}

// On these forms the destination is a real package title, not free text.
const PACKAGE_SOURCES: Enquiry["source"][] = ["package-detail", "packages-page", "welcome-popup"];

/** "Mesmerizing Vietnam" becomes "lead_mesmerizing_vietnam". Google allows 40 characters. */
export function packageLeadEvent(title: string) {
  const name = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_");
  return `lead_${name.replace(/^_+/, "")}`.slice(0, 40).replace(/_+$/, "");
}

/**
 * Tells Google Analytics that an enquiry was sent and which package it was for.
 * `generate_lead` counts every lead; the second event gives each package its own
 * line in the Events report. Never pass names, emails or phone numbers.
 */
export function trackLead(enquiry: Pick<Enquiry, "destination" | "source">) {
  try {
    const title = enquiry.destination.trim();
    const params = { package_name: title || "Not specified", lead_source: enquiry.source };
    window.gtag?.("event", "generate_lead", params);
    if (title && title !== "Not sure yet" && PACKAGE_SOURCES.includes(enquiry.source)) {
      window.gtag?.("event", packageLeadEvent(title), params);
    }
  } catch {
    // Tracking must never make a saved enquiry look like it failed.
  }
}
