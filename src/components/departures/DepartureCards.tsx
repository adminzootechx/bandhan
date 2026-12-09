"use client";

import React, { useState } from "react";
import Image from "@/components/ui/SiteImage";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import BookingModal from "@/components/packages/BookingModal";
import type { TourPackage } from "@/data/mockData";
import { withTaxMark } from "@/lib/priceLabel";
import {
  getDepartureUrgency,
  type DepartureStatus,
  type GroupDeparture,
} from "@/lib/departures/types";

const departureVisuals = [
  {
    keywords: ["ladakh", "leh"],
    label: "High-altitude adventure",
  },
  {
    keywords: ["kashmir", "srinagar", "gulmarg"],
    label: "Valleys & mountain views",
  },
  {
    keywords: ["sikkim", "northeast", "darjeeling"],
    label: "Himalayan discovery",
  },
  {
    keywords: ["europe", "paris", "switzerland", "italy"],
    label: "Iconic cities & culture",
  },
  {
    keywords: ["kerala", "munnar", "alleppey"],
    label: "Backwaters & slow travel",
  },
  {
    keywords: ["goa"],
    label: "A sunny coastal escape",
  },
];

const fallbackVisual = {
  label: "Curated group experience",
};

// Refined, editorial status system — muted navy/gold instead of cartoon colors.
const statusStyles: Record<
  DepartureStatus,
  { label: string; badge: string; dot: string; bar: string }
> = {
  "filling-fast": {
    label: "Filling fast",
    badge: "border-accent/30 bg-accent/10 text-accent-dark",
    dot: "bg-accent",
    bar: "bg-accent",
  },
  "limited-seats": {
    label: "Limited seats",
    badge: "border-gold/40 bg-gold/15 text-gold-dark",
    dot: "bg-gold",
    bar: "bg-gold-dark",
  },
  guaranteed: {
    label: "Guaranteed",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  "sold-out": {
    label: "Sold out",
    badge: "border-slate-300 bg-slate-100 text-slate-500",
    dot: "bg-slate-400",
    bar: "bg-slate-400",
  },
};

function getDepartureVisual(destination: string) {
  const normalizedDestination = destination.toLowerCase();
  return (
    departureVisuals.find(({ keywords }) =>
      keywords.some((keyword) => normalizedDestination.includes(keyword))
    ) ?? fallbackVisual
  );
}

/** The cover photo of the published tour (from the admin panel) that this departure is for. */
function getDepartureImage(destination: string, packages: TourPackage[]) {
  const normalizedDestination = destination.trim().toLowerCase();
  if (!normalizedDestination) return "";
  const match = packages.find((pkg) =>
    [pkg.destination, pkg.title].some((value) => {
      const normalized = value?.trim().toLowerCase();
      return Boolean(normalized) && (normalized!.includes(normalizedDestination) || normalizedDestination.includes(normalized!));
    })
  );
  return match?.image || "";
}

interface DepartureCardsProps {
  departures: GroupDeparture[];
  /** Published tours, used for each departure's cover photo. */
  packages: TourPackage[];
  className?: string;
  /** Extra classes for each card's wrapper, e.g. fixed widths inside a slider. */
  itemClassName?: string;
}

/** Group departure cards with live seat counts and a booking modal. Shared by the home page and /departures. */
export const DepartureCards: React.FC<DepartureCardsProps> = ({
  departures,
  packages,
  className = "grid gap-5 md:grid-cols-2 xl:grid-cols-4",
  itemClassName,
}) => {
  const [selected, setSelected] = useState<GroupDeparture | null>(null);

  return (
    <>
      <Stagger className={className} stagger={0.05}>
        {departures.map((departure) => {
          const soldOut = departure.seats_left <= 0;
          const totalSeats = Math.max(departure.total_seats, 1);
          const seatsLeft = Math.max(departure.seats_left, 0);
          const bookedPercent = Math.min(
            100,
            Math.max(0, ((totalSeats - seatsLeft) / totalSeats) * 100)
          );
          const visual = getDepartureVisual(departure.destination);
          const urgency = getDepartureUrgency(
            departure.seats_left,
            departure.total_seats
          );
          const status = statusStyles[urgency?.status ?? departure.status];

          return (
            <StaggerItem key={departure.id} as="article" y={28} className={itemClassName}>
              <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-primary/10 bg-white transition-colors hover:border-primary/25">
                <div className="relative h-44 overflow-hidden bg-primary sm:h-48">
                  <Image
                    src={getDepartureImage(departure.destination, packages)}
                    alt={`Scenic view from ${departure.destination}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="bg-primary object-cover"
                  />
                  <div className="absolute inset-0 bg-ink-deep/45" />

                  <span
                    className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${status.badge}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {urgency?.label ?? status.label}
                  </span>

                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold text-white/75">
                      <MapPin size={14} />
                      {visual.label}
                    </div>
                    <h3 className="max-w-lg font-heading text-xl font-bold leading-tight sm:text-[1.35rem]">
                      {departure.destination}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="grid grid-cols-2 gap-4 border-b border-primary/10 pb-4">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} className="shrink-0 text-accent" />
                      <div className="min-w-0">
                        <span className="block text-[8px] font-bold uppercase tracking-[0.1em] text-foreground-light">
                          Departure
                        </span>
                        <span className="block truncate text-[11px] font-bold text-primary">
                          {departure.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock3 size={15} className="shrink-0 text-accent" />
                      <div className="min-w-0">
                        <span className="block text-[8px] font-bold uppercase tracking-[0.1em] text-foreground-light">
                          Duration
                        </span>
                        <span className="block truncate text-[11px] font-bold text-primary">
                          {departure.duration || "TBA"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Genuine seat availability — no fake scarcity widgets */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold text-foreground-muted">
                        <strong className="text-primary">{seatsLeft}</strong> of {totalSeats} seats left
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-foreground-light">
                        {Math.round(bookedPercent)}% booked
                      </span>
                    </div>
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`${departure.destination} seats booked`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(bookedPercent)}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${status.bar}`}
                        style={{ width: `${bookedPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <span className="block text-[8px] font-bold uppercase tracking-[0.12em] text-foreground-light">
                        Price per person
                      </span>
                      <div className="mt-0.5 text-xl font-extrabold text-primary">
                        {withTaxMark(departure.price) || "On request"}
                      </div>
                    </div>

                    <PrimaryButton
                      variant={soldOut ? "navy" : "coral"}
                      size="sm"
                      disabled={soldOut}
                      onClick={() => setSelected(departure)}
                      rightIcon={!soldOut ? <ArrowRight size={16} /> : undefined}
                      className="shrink-0 !rounded-lg"
                    >
                      {soldOut ? "Sold Out" : "Book Now"}
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>

      <BookingModal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        packageTitle={selected?.destination || ""}
        departureId={selected?.id}
        initialTravelDate={selected?.date}
        seatsLeft={selected?.seats_left}
      />
    </>
  );
};

export default DepartureCards;
