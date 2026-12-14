"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Image from "@/components/ui/SiteImage";
import type { Destination } from "@/data/mockData";
import { useCollection } from "@/lib/admin/store";
import { homepageDestinations } from "@/lib/homepageDestinations";

const SLIDE_MS = 4500;
const FALLBACK = { id: "fallback", name: "Marina Bay, Singapore", image: "/pdf-assets/singapore-marina-bay.jpg" };

export interface PopupPhoto {
  id: string;
  name: string;
  image: string;
}

/**
 * Popup backdrop, one photo after another: the given photos on a package page,
 * otherwise those from the homepage's destinations section.
 */
export default function WelcomePopupPhotos({ photos }: { photos?: PopupPhoto[] }) {
  const { items } = useCollection<Destination>("destinations");
  const withPhotos = homepageDestinations(items).filter((destination) => destination.image);
  const slides: PopupPhoto[] = photos?.length ? photos : withPhotos.length ? withPhotos : [FALLBACK];
  const count = slides.length;

  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const active = step % count;

  useEffect(() => {
    if (!auto || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setStep((current) => current + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [auto, count, step]);

  return (
    <>
      {slides.map((slide, index) =>
        // Load only the photos seen so far plus the next one.
        index <= step + 1 ? (
          <div
            key={slide.id}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 860px"
              className="object-cover"
            />
          </div>
        ) : null
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/95 via-ink-deep/45 to-transparent md:via-ink-deep/55" aria-hidden="true" />

      <div className="absolute inset-x-5 top-5 hidden items-center justify-between gap-3 md:inset-x-8 md:top-8 md:flex">
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-ink-deep/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <MapPin size={13} className="shrink-0" aria-hidden="true" />
          <span className="truncate">{slides[active].name}</span>
        </span>
        {count > 1 && (
          <div className="flex shrink-0">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setAuto(false);
                  setStep(index);
                }}
                aria-label={`Show ${slide.name}`}
                aria-current={index === active}
                className="group flex h-6 items-center px-[3px]"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${index === active ? "w-4 bg-gold" : "w-1.5 bg-white/65 group-hover:bg-white"}`} />
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
