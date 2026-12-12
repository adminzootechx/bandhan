"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { submitEnquiry } from "@/lib/admin/store";
import { todayInIndia } from "@/lib/packageDates";

const inputClass =
  "w-full min-w-0 rounded-lg border border-primary/15 bg-white px-4 py-3 text-base font-medium text-primary outline-none transition placeholder:text-slate-400 hover:border-primary/30 focus:border-accent focus:ring-3 focus:ring-accent/10";
const labelClass = "text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary/65";

const emptyForm = { name: "", phone: "", email: "", departureDate: "", packageName: "", message: "" };
const noSubscription = () => () => {};

/**
 * Package enquiry form. Leads land in Admin → Enquiries.
 * Pass `packageNames` to let the visitor choose (the packages list), or
 * `packageName` to fix the package (that package's own page).
 */
export default function PackageEnquiryForm({ packageName, packageNames = [] }: { packageName?: string; packageNames?: string[] }) {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // Read in the browser only: the page is prerendered, so a build-time date would go stale.
  const today = useSyncExternalStore(noSubscription, () => todayInIndia(), () => "");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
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
        destination: packageName ?? form.packageName,
        message: form.message,
        source: packageName ? "package-detail" : "packages-page",
      });
      setSubmitted(true);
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
    <form onSubmit={handleSubmit} className="rounded-xl border border-primary/15 bg-white p-5 text-primary shadow-soft sm:p-8">
      <div className="mb-6 border-b border-primary/10 pb-5">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-primary">{packageName ? "Enquire about this package" : "Enquire about a package"}</h2>
        <p className="mt-2 text-sm leading-6 text-foreground-muted">
          Share your details and our team will get back to you.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className={labelClass}>Name</span>
          <input type="text" name="name" required minLength={2} value={form.name} onChange={handleChange} placeholder="Your full name" autoComplete="name" className={inputClass} />
        </label>
        <label className="space-y-1.5">
          <span className={labelClass}>Contact no.</span>
          <input type="tel" name="phone" required minLength={6} value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" className={inputClass} />
        </label>
        <label className="space-y-1.5">
          <span className={labelClass}>Email</span>
          <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="name@example.com" autoComplete="email" className={inputClass} />
        </label>
        <label className="space-y-1.5">
          <span className={labelClass}>Departure date</span>
          <input type="date" name="departureDate" required min={today || undefined} value={form.departureDate} onChange={handleChange} className={inputClass} />
        </label>
        <label className="space-y-1.5 sm:col-span-2">
          <span className={labelClass}>Package</span>
          {packageName ? (
            <input type="text" readOnly value={packageName} className={`${inputClass} bg-slate-50`} />
          ) : (
            <select name="packageName" required value={form.packageName} onChange={handleChange} className={inputClass}>
              <option value="">Select a package</option>
              {packageNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
          )}
        </label>
        <label className="space-y-1.5 sm:col-span-2">
          <span className={labelClass}>Message</span>
          <textarea name="message" required minLength={3} rows={4} maxLength={8000} value={form.message} onChange={handleChange} placeholder="Number of travellers, questions, special requests…" className={inputClass} />
        </label>
      </div>

      <div className="mt-6">
        {submitError && <p className="mb-3 text-sm font-semibold text-red-600" role="alert">{submitError}</p>}
        <PrimaryButton type="submit" variant="coral" size="md" isLoading={submitting} className="w-full sm:w-auto">
          Send enquiry
        </PrimaryButton>
      </div>
    </form>
  );
}
