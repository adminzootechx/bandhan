"use client";

import { useMemo } from "react";
import { useCollection } from "@/lib/admin/store";
import type { SiteSettings } from "@/lib/admin/types";
import { DEFAULT_SITE_SETTINGS, SITE_SETTINGS_ID } from "@/lib/siteSettingsDefaults";

export { DEFAULT_SITE_SETTINGS, SITE_SETTINGS_ID };

/** Digits only, for tel: and wa.me links ("+91 94223 32610" -> "919422332610"). */
export function phoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function telHref(value: string) {
  return `tel:+${phoneDigits(value)}`;
}

export function whatsappHref(value: string) {
  return `https://wa.me/${phoneDigits(value)}`;
}

export function mapEmbedSrc(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

/** Saved settings merged over the defaults, so a blank field never empties the site. */
export function resolveSiteSettings(saved?: Partial<SiteSettings> | null): SiteSettings {
  const merged = { ...DEFAULT_SITE_SETTINGS };
  if (!saved) return merged;
  for (const [key, value] of Object.entries(saved) as Array<[keyof SiteSettings, unknown]>) {
    if (typeof value === "string" && value.trim()) (merged as Record<string, unknown>)[key] = value.trim();
  }
  return merged;
}

export function useSiteSettings(): SiteSettings {
  const { items } = useCollection<SiteSettings>("settings");
  const saved = items.find((item) => item.id === SITE_SETTINGS_ID);
  return useMemo(() => resolveSiteSettings(saved), [saved]);
}
