"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import DepartureCards from "@/components/departures/DepartureCards";
import { usePageContent } from "@/lib/pageContent/client";
import { useCollection } from "@/lib/admin/store";
import type { TourPackage } from "@/data/mockData";
import { homepagePackages } from "@/lib/packageCategory";
import type { GroupDeparture } from "@/lib/departures/types";

/** Homepage slider of the same group departures listed on /departures. Hidden when there are none. */
export const DeparturesSlider: React.FC = () => {
  const c = usePageContent("home").departures;
  const { items: packages } = useCollection<TourPackage>("packages");
  const publishedPackages = homepagePackages(packages, "all", Infinity);
  const [departures, setDepartures] = useState<GroupDeparture[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    fetch("/api/departures", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { departures: [] }))
      .then((data) => setDepartures(data.departures || []))
      .catch(() => setDepartures([]));
  }, []);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [departures.length, updateArrows]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: "smooth" });
  };

  if (departures.length === 0) return null;

  const arrowClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition-colors hover:border-navy hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

  return (
    <section id="upcoming-departures" className="relative z-10 bg-[#edf2f5] py-16 dark:bg-sand sm:py-20" aria-roledescription="carousel" aria-label={c.title}>
      <Container>
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle align="left" badge={c.badge} title={c.title} description={c.description} className="max-w-2xl" />
          <div className="flex shrink-0 items-center gap-4 self-start md:self-end">
            <Link
              href="/departures"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
            >
              {c.linkLabel}
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <div className="flex gap-2">
              <button type="button" className={arrowClass} onClick={() => scrollByPage(-1)} disabled={!canPrev} aria-label="Previous departures" aria-controls="departures-slider-track">
                <ChevronLeft size={20} />
              </button>
              <button type="button" className={arrowClass} onClick={() => scrollByPage(1)} disabled={!canNext} aria-label="Next departures" aria-controls="departures-slider-track">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          id="departures-slider-track"
          className="-mx-1 snap-x snap-mandatory overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          aria-label="Upcoming departures, scroll sideways for more"
        >
          <DepartureCards
            departures={departures}
            packages={publishedPackages}
            className="flex gap-5"
            itemClassName="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          />
        </div>
      </Container>
    </section>
  );
};

export default DeparturesSlider;
