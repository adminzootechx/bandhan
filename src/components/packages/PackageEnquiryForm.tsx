"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { submitEnquiry } from "@/lib/admin/store";
import { formatPackageDate, todayInIndia, upcomingPackageDates } from "@/lib/packageDates";
import type { PackageDepartureDate, TourPackage } from "@/data/mockData";

const inputBase =
  "w-full min-w-0 rounded-lg border border-primary/15 bg-white px-4 text-base font-medium text-primary outline-none transition placeholder:text-slate-400 hover:border-primary/30 focus:border-accent focus:ring-3 focus:ring-accent/10";
const labelClass = "text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary/65";

const emptyForm = { name: "", phone: "", email: "", departureDate: "", packageId: "", message: "" };
const noSubscription = () => () => {};
const UNDECIDED = "Not sure yet";

type EnquiryPackage = Pick<TourPackage, "id" | "title" | "departureDates">;

const isSoldOut = (date: PackageDepartureDate) => Boolean(date.soldOut || date.seatsLeft === 0);

interface PackageEnquiryFormProps {
  pkg?: EnquiryPackage;
  packages?: EnquiryPackage[];
  /** Set by the welcome popup, which has its own card, heading and thank-you screen. */
  popup?: { onSent: (sent: { name: string; email: string }) => void };
}

/**
 * Package enquiry form. Leads land in Admin → Enquiries.
 * Pass `packages` to let the visitor choose (the packages list), or `pkg` to
 * fix the package (that package's own page). Only the package's own upcoming
 * departures can be picked; a package without any takes a preferred date.
 * The welcome popup has no package field, so it takes any preferred date.
 */
export default function PackageEnquiryForm({ pkg, packages = [], popup }: PackageEnquiryFormProps) {
  const inputClass = `${inputBase} ${popup ? "py-2.5" : "py-3"}`;
  const fieldClass = popup ? "space-y-1" : "space-y-1.5";
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // Read in the browser only: the page is prerendered, so a build-time date would go stale.
  const today = useSyncExternalStore(noSubscription, () => todayInIndia(), () => "");

  const isUndecided = !pkg && form.packageId === UNDECIDED;
  const selected = pkg ?? packages.find((item) => item.id === form.packageId);
  const dates = upcomingPackageDates(selected?.departureDates);
  const hasOpenDates = dates.some((date) => !isSoldOut(date));

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    // A date belongs to one package, so changing the package clears it.
    setForm((current) => ({ ...current, ...(name === "packageId" ? { departureDate: "" } : {}), [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        departureDate: form.departureDate,
        destination: popup ? "" : selected?.title ?? UNDECIDED,
        message: form.message,
        ...(popup ? { subject: "Welcome popup enquiry" } : {}),
        source: popup ? "welcome-popup" : pkg ? "package-detail" : "packages-page",
      });
      if (popup) popup.onSent({ name: form.name, email: form.email });
      else setSubmitted(true);
      setForm(emptyForm);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not submit your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/15 bg-white p-7 text-primary shadow-soft sm:p-9" role="status">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
          <Check size={30} strokeWidth={3} />
        </div>
        <h2 className="mt-6 font-heading text-2xl font-bold text-primary">Thank you, we have your enquiry.</h2>
        <p className="mt-3 text-sm leading-7 text-foreground-muted">
          Our team will contact you about your trip.
        </p>
        <div className="mt-6">
          <PrimaryButton variant="navy" size="md" onClick={() => setSubmitted(false)}>
            Send another enquiry
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={popup ? "" : "rounded-xl border border-primary/15 bg-white p-5 text-primary shadow-soft sm:p-8"}>
      {!popup && <div className="mb-6 border-b border-primary/10 pb-5">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-primary">{pkg ? "Enquire about this package" : "Enquire about a package"}</h2>
        <p className="mt-2 text-sm leading-6 text-foreground-muted">
          Share your details and our team will get back to you.
        </p>
      </div>}

      <div className={`grid sm:grid-cols-2 ${popup ? "gap-3" : "gap-5"}`}>
        <label className={fieldClass}>
          <span className={labelClass}>Name</span>
          <input type="text" name="name" required minLength={2} value={form.name} onChange={handleChange} placeholder="Your full name" autoComplete="name" className={inputClass} />
        </label>
        <label className={fieldClass}>
          <span className={labelClass}>Contact no.</span>
          <input type="tel" name="phone" required minLength={6} value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" className={inputClass} />
        </label>
        {!popup && <label className={`${fieldClass} sm:col-span-2`}>
          <span className={labelClass}>Package</span>
          {pkg ? (
            <input type="text" readOnly value={pkg.title} className={`${inputClass} bg-slate-50`} />
          ) : (
            <select name="packageId" required value={form.packageId} onChange={handleChange} className={inputClass}>
              <option value="">Select a package</option>
              {packages.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
              <option value={UNDECIDED}>{UNDECIDED}</option>
            </select>
          )}
        </label>}
        <label className={popup ? `${fieldClass} sm:col-span-2` : fieldClass}>
          <span className={labelClass}>Email</span>
          <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="name@example.com" autoComplete="email" className={inputClass} />
        </label>
        {popup ? (
          <label className={`${fieldClass} sm:col-span-2`}>
            <span className={labelClass}>Departure date</span>
            <input type="date" name="departureDate" required min={today || undefined} value={form.departureDate} onChange={handleChange} className={inputClass} />
          </label>
        ) : (
          <label className={fieldClass}>
            <span className={labelClass}>Departure date</span>
            {!selected && !isUndecided ? (
              <select name="departureDate" disabled value="" className={`${inputClass} disabled:bg-slate-50 disabled:text-slate-400`}>
                <option value="">Pick package first</option>
              </select>
            ) : hasOpenDates ? (
              <select name="departureDate" required value={form.departureDate} onChange={handleChange} className={inputClass}>
                <option value="">Select a departure date</option>
                {dates.map((date) => (
                  <option key={date.startDate} value={date.startDate} disabled={isSoldOut(date)}>
                    {formatPackageDate(date)}{isSoldOut(date) ? " (sold out)" : ""}
                  </option>
                ))}
              </select>
            ) : (
              <input type="date" name="departureDate" required min={today || undefined} value={form.departureDate} onChange={handleChange} className={inputClass} />
            )}
            {selected && !hasOpenDates && (
              <span className="block text-xs text-foreground-muted">
                {dates.length ? "The scheduled dates are sold out. Tell us when you would like to travel." : "No fixed dates yet. Tell us when you would like to travel."}
              </span>
            )}
          </label>
        )}
        <label className={`${fieldClass} sm:col-span-2`}>
          <span className={labelClass}>Message</span>
          <textarea name="message" required minLength={3} rows={popup ? 2 : 4} maxLength={8000} value={form.message} onChange={handleChange} placeholder="Number of travellers, questions, special requests…" className={inputClass} />
        </label>
      </div>

      <div className={popup ? "mt-4" : "mt-6"}>
        {submitError && <p className="mb-3 text-sm font-semibold text-red-600" role="alert">{submitError}</p>}
        <PrimaryButton type="submit" variant="coral" size="md" isLoading={submitting} className={popup ? "w-full" : "w-full sm:w-auto"}>
          Send enquiry
        </PrimaryButton>
      </div>
    </form>
  );
}
