"use client";

import { telHref, useSiteSettings } from "@/lib/siteSettings";

export default function CorporateDeskContact() {
  const settings = useSiteSettings();
  return (
    <>
      <p className="mt-3 font-heading text-lg font-bold text-primary">{settings.corporateName}</p>
      <p className="text-sm text-foreground-muted">{settings.corporateRole}</p>
      <a href={telHref(settings.corporatePhone)} className="mt-4 block font-heading text-xl font-bold text-primary hover:text-accent">{settings.corporatePhone}</a>
      <a href={`mailto:${settings.corporateEmail}`} className="mt-1 block text-sm text-foreground-muted hover:text-accent">{settings.corporateEmail}</a>
      <p className="mt-5 text-sm leading-6 text-foreground-muted">Bandhan Tours Pvt. Ltd., {settings.address}</p>
    </>
  );
}
