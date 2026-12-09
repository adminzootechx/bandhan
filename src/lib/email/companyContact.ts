import "server-only";

import { isDbConfigured } from "@/lib/db";
import { listCachedPublicContent } from "@/lib/content/cache";
import type { SiteSettings } from "@/lib/admin/types";
import { DEFAULT_SITE_SETTINGS, SITE_SETTINGS_ID } from "@/lib/siteSettingsDefaults";
import { COMPANY } from "./company";

const digits = (value: string) => value.replace(/\D/g, "");
const pick = (saved: Partial<SiteSettings> | undefined, key: keyof SiteSettings) =>
  (typeof saved?.[key] === "string" && saved[key]!.trim()) || DEFAULT_SITE_SETTINGS[key];

/** Copy the saved Site Settings contact details into COMPANY for emails and PDFs. */
export async function loadCompanyContact() {
  if (!isDbConfigured()) return;
  try {
    const items = await listCachedPublicContent<SiteSettings>("settings");
    const saved = items.find((item) => item.id === SITE_SETTINGS_ID);
    const phone = pick(saved, "phone");
    const whatsapp = pick(saved, "whatsapp");
    COMPANY.email = pick(saved, "email");
    COMPANY.phoneLabel = phone;
    COMPANY.phoneHref = `tel:+${digits(phone)}`;
    COMPANY.whatsappLabel = whatsapp;
    COMPANY.whatsappHref = `https://wa.me/${digits(whatsapp)}`;
    COMPANY.address = pick(saved, "address");
    COMPANY.hours = pick(saved, "officeHours");
  } catch (error) {
    // Documents still go out with the last known details.
    console.error("load company contact error:", error);
  }
}
