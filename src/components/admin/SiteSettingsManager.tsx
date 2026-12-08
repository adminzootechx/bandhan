"use client";

import React, { useState } from "react";
import { store, useCollection } from "@/lib/admin/store";
import type { SiteSettings } from "@/lib/admin/types";
import { DEFAULT_SITE_SETTINGS, SITE_SETTINGS_ID, resolveSiteSettings } from "@/lib/siteSettings";
import PageHeader from "./PageHeader";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-primary transition-colors focus:border-accent focus:outline-none";
const labelClass = "text-[11px] font-bold uppercase tracking-wider text-primary";

type FieldKey = Exclude<keyof SiteSettings, "id">;

const SECTIONS: Array<{ title: string; description: string; fields: Array<{ key: FieldKey; label: string; long?: boolean }> }> = [
  {
    title: "Contact details",
    description: "Used in the footer, contact page, package pages, chatbot and the floating WhatsApp button.",
    fields: [
      { key: "phone", label: "Phone number" },
      { key: "whatsapp", label: "WhatsApp number" },
      { key: "email", label: "Email" },
      { key: "officeHours", label: "Office hours" },
      { key: "address", label: "Office address (also drives the map)", long: true },
    ],
  },
  {
    title: "Social links",
    description: "Footer social icons. Paste full URLs.",
    fields: [
      { key: "facebookUrl", label: "Facebook URL" },
      { key: "instagramUrl", label: "Instagram URL" },
      { key: "linkedinUrl", label: "LinkedIn URL" },
    ],
  },
  {
    title: "Footer text",
    description: "Copy shown in the site footer.",
    fields: [
      { key: "footerAbout", label: "About blurb", long: true },
      { key: "footerNewsletter", label: "Newsletter blurb", long: true },
    ],
  },
  {
    title: "Corporate / MICE desk",
    description: "Contact person shown on the Corporate & MICE page.",
    fields: [
      { key: "corporateName", label: "Name" },
      { key: "corporateRole", label: "Role" },
      { key: "corporatePhone", label: "Phone" },
      { key: "corporateEmail", label: "Email" },
    ],
  },
];

export function SiteSettingsManager() {
  const { items, ready } = useCollection<SiteSettings>("settings");
  const saved = resolveSiteSettings(items.find((item) => item.id === SITE_SETTINGS_ID));
  const [draft, setDraft] = useState<Partial<SiteSettings>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const value = (key: FieldKey) => draft[key] ?? saved[key];
  const dirty = Object.keys(draft).length > 0;

  const save = async () => {
    setSaving(true);
    setMessage("");
    try {
      await store.add("settings", { ...saved, ...draft, id: SITE_SETTINGS_ID });
      setDraft({});
      setMessage("Saved. The website now shows these details.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Site Settings"
        description="Contact details, social links and site-wide text. Leave a field blank to use the default."
        action={<PrimaryButton variant="navy" size="sm" disabled={saving || !dirty || !ready} onClick={save}>{saving ? "Saving…" : "Save changes"}</PrimaryButton>}
      />
      {message && <p className="mb-5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary">{message}</p>}
      <div className="space-y-6">
        {SECTIONS.map((section) => (
          <section key={section.title} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft sm:p-7">
            <h2 className="font-heading text-lg font-bold text-primary">{section.title}</h2>
            <p className="mt-1 text-xs text-foreground-muted">{section.description}</p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {section.fields.map((field) => (
                <label key={field.key} className={"space-y-1.5 " + (field.long ? "sm:col-span-2" : "")}>
                  <span className={labelClass}>{field.label}</span>
                  {field.long ? (
                    <textarea rows={3} value={value(field.key)} placeholder={DEFAULT_SITE_SETTINGS[field.key]} onChange={(event) => setDraft((current) => ({ ...current, [field.key]: event.target.value }))} className={inputClass} />
                  ) : (
                    <input value={value(field.key)} placeholder={DEFAULT_SITE_SETTINGS[field.key]} onChange={(event) => setDraft((current) => ({ ...current, [field.key]: event.target.value }))} className={inputClass} />
                  )}
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default SiteSettingsManager;
