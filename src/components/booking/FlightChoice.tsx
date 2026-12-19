"use client";

import { MapPin, Plane } from "lucide-react";
import type { PackagePricing } from "@/data/mockData";
import { DEFAULT_FLIGHT_FROM, formatMoney, type FlightOption } from "@/lib/bookings/pricing";

/** "With flights / Without flights" picker shared by the booking engine and the agent/admin booking form. */
export default function FlightChoice({
  value,
  onChange,
  pricing,
  startingPoint,
  noFlights = false,
}: {
  value: FlightOption;
  onChange: (value: FlightOption) => void;
  pricing: Pick<PackagePricing, "flightPrice" | "flightFrom">;
  startingPoint?: string;
  /** The package is sold without flights only. */
  noFlights?: boolean;
}) {
  const from = pricing.flightFrom?.trim() || DEFAULT_FLIGHT_FROM;
  const flightPrice = pricing.flightPrice || 0;
  const options = [
    {
      value: "without" as const,
      label: "Without flights",
      hint: `Land package only. Join and leave at ${startingPoint?.trim() || "the destination"}.`,
      Icon: MapPin,
    },
    {
      value: "with" as const,
      label: "With flights",
      hint:
        flightPrice > 0
          ? `Return flights ex-${from}. Adds ${formatMoney(flightPrice)} per person.`
          : `Return flights ex-${from}. Airfare confirmed by your consultant.`,
      Icon: Plane,
    },
  ].filter((option) => !noFlights || option.value === "without");

  return (
    <div role="radiogroup" aria-label="Flights" className={`grid gap-px border border-primary/12 bg-primary/12 ${noFlights ? "" : "sm:grid-cols-2"}`}>
      {options.map(({ value: option, label, hint, Icon }) => {
        const selected = value === option;
        return (
          <button
            type="button"
            key={option}
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={`flex items-start gap-3 p-4 text-left transition-colors duration-200 ${
              selected ? "bg-primary text-white" : "bg-white hover:bg-sand-light"
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] ${
                selected ? "bg-white/10 text-gold" : "bg-sand text-accent"
              }`}
            >
              <Icon size={17} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <strong className="block text-sm font-bold">{label}</strong>
              <span className={`mt-1 block text-xs leading-5 ${selected ? "text-white/60" : "text-foreground-muted"}`}>
                {hint}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
