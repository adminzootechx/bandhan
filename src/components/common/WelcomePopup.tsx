"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Briefcase, Check, Heart, Palmtree, Plane, Users, X } from "lucide-react";
import WelcomePopupPhotos from "./WelcomePopupPhotos";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { submitEnquiry } from "@/lib/admin/store";
import { usePageContent } from "@/lib/pageContent/client";

// Shown once per visit. Closing or submitting it sets this flag for the current
// tab only, so it stays away while browsing and returns on the next visit.
const SEEN_KEY = "bandhan-welcome-popup-seen";
const OPEN_DELAY_MS = 600;
const CLOSE_BUTTON_DELAY_MS = 2000;

const INTERESTS = [
  { label: "Domestic tours", icon: Palmtree },
  { label: "International tours", icon: Plane },
  { label: "Honeymoon packages", icon: Heart },
  { label: "Group departures", icon: Users },
  { label: "Corporate / MICE", icon: Briefcase },
];

function hasSeenPopup(): boolean {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markPopupSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage blocked (e.g. private mode) — the popup may show again on the next page load.
  }
}

// Matches the package enquiry form.
const inputClass =
  "w-full min-w-0 rounded-lg border border-primary/15 bg-white px-4 py-3 text-base font-medium text-primary outline-none transition placeholder:text-slate-400 hover:border-primary/30 focus:border-accent focus:ring-3 focus:ring-accent/10";
const labelClass = "text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary/65";

type Status = "form" | "submitting" | "done";

export default function WelcomePopup() {
  const pathname = usePathname();
  // Not on staff consoles or the auth pages, where it would cover the form.
  const enabled =
    !pathname?.startsWith("/admin") &&
    !pathname?.startsWith("/agent") &&
    pathname !== "/signin" &&
    pathname !== "/signup";

  // The same figures as the homepage, edited in Admin → Page Content.
  const { stats } = usePageContent("home").whyChooseUs;

  const [isOpen, setIsOpen] = useState(false);
  const [canClose, setCanClose] = useState(false);
  const [status, setStatus] = useState<Status>("form");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "" });

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setTimeout(() => {
      if (!hasSeenPopup()) setIsOpen(true);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  // The close button only appears a couple of seconds after the popup opens.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => setCanClose(true), CLOSE_BUTTON_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !canClose) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        markPopupSeen();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, canClose]);

  if (!enabled || !isOpen) return null;

  const close = () => {
    markPopupSeen();
    setIsOpen(false);
  };

  const updateField =
    (field: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      await submitEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        destination: "",
        subject: "Welcome popup sign-up",
        message: form.interest
          ? `Signed up from the welcome popup. Interested in: ${form.interest}.`
          : "Signed up from the welcome popup.",
        source: "welcome-popup",
      });
      markPopupSeen();
      setStatus("done");
      setCanClose(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Something went wrong. Please try again."
      );
      setStatus("form");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-primary/45 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      onClick={(event) => {
        if (canClose && event.target === event.currentTarget) close();
      }}
    >
      <div className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white text-primary shadow-2xl motion-safe:animate-[chatbot-window-in_360ms_cubic-bezier(0.16,1,0.3,1)_both] md:min-h-[min(36rem,calc(100dvh-2rem))] md:max-w-4xl md:flex-row">
        <button
          type="button"
          onClick={close}
          disabled={!canClose}
          aria-hidden={!canClose}
          tabIndex={canClose ? 0 : -1}
          className={`absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary/60 transition duration-300 hover:bg-slate-100 hover:text-primary ${
            canClose ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-label="Close"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* Photo panel: a banner on phones, the left half from `md` up. */}
        <div className="relative flex min-h-36 shrink-0 flex-col justify-end overflow-hidden bg-ink-deep p-5 text-white md:min-h-0 md:w-[42%] md:p-8">
          <WelcomePopupPhotos />
          <div className="relative">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">Welcome to Bandhan Tours</span>
            <h2 id="welcome-popup-title" className="mt-1.5 font-heading text-2xl font-extrabold leading-tight tracking-tight text-white md:mt-3 md:text-[2rem]">
              Your next journey starts here
            </h2>
            <p className="mt-3 hidden text-sm leading-6 text-white/85 md:block">
              Be the first to hear about new departures and special offers.
            </p>
            {stats.length > 0 && (
              <dl className="mt-6 hidden gap-8 border-t border-white/25 pt-5 md:flex">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-0.5 text-xs leading-4 text-white/80">{stat.label}</dt>
                    <dd className="font-heading text-2xl font-extrabold text-gold">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 md:p-8">
          {status === "done" ? (
            <div role="status" className="my-auto">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <Check size={30} strokeWidth={3} />
              </div>
              <h3 className="mt-6 font-heading text-2xl font-bold text-primary">
                Thank you, {form.name}!
              </h3>
              <p className="mt-3 text-sm leading-7 text-foreground-muted">
                Our travel team will be in touch on {form.email} with handpicked offers.
              </p>
              <div className="mt-6">
                <PrimaryButton variant="navy" size="md" onClick={close}>
                  Start exploring
                </PrimaryButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4 md:mb-6 md:pr-10">
                <h3 className="font-heading text-lg font-bold tracking-tight text-primary md:text-2xl">Get exclusive travel deals</h3>
                <p className="mt-1 text-sm leading-6 text-foreground-muted">Share your details and our travel team will be in touch.</p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5">
                <label className="space-y-1.5">
                  <span className={labelClass}>Name</span>
                  <input required minLength={2} value={form.name} onChange={updateField("name")} autoComplete="name" placeholder="Your full name" className={inputClass} />
                </label>
                <label className="space-y-1.5">
                  <span className={labelClass}>Contact no.</span>
                  <input required type="tel" inputMode="tel" minLength={6} value={form.phone} onChange={updateField("phone")} autoComplete="tel" placeholder="+91 98765 43210" className={inputClass} />
                </label>
                <label className="space-y-1.5 sm:col-span-2">
                  <span className={labelClass}>Email</span>
                  <input required type="email" value={form.email} onChange={updateField("email")} autoComplete="email" placeholder="name@example.com" className={inputClass} />
                </label>
              </div>

              <fieldset className="mt-4 sm:mt-5">
                <legend className={labelClass}>I&apos;m interested in</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {INTERESTS.map(({ label: interest, icon: Icon }) => (
                    <label key={interest} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="interest"
                        value={interest}
                        checked={form.interest === interest}
                        onChange={updateField("interest")}
                        className="peer sr-only"
                      />
                      <span
                        className={`flex min-h-10 items-center gap-2 rounded-lg border px-2.5 text-[0.8rem] font-semibold transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 sm:min-h-11 sm:px-4 sm:text-sm ${
                          form.interest === interest
                            ? "border-accent bg-accent text-white"
                            : "border-primary/15 bg-white text-primary/75 hover:border-accent/40"
                        }`}
                      >
                        <Icon size={15} aria-hidden="true" className="hidden sm:block" />
                        {interest}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 sm:mt-6">
                {error && <p className="mb-3 text-sm font-semibold text-red-600" role="alert">{error}</p>}
                <PrimaryButton type="submit" variant="coral" size="md" isLoading={status === "submitting"} fullWidth>
                  Get travel deals
                </PrimaryButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
