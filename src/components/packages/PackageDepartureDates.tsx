"use client";

import { useState } from "react";
import Link from "next/link";
import type { PackageDepartureDate } from "@/data/mockData";
import { formatPackageDate, packageDateBookingHref } from "@/lib/packageDates";

type DepartureFilter = "all" | "mumbai" | "pune" | "joining-leaving";

const filters: { value: DepartureFilter; label: string }[] = [
  { value: "all", label: "All departures" },
  { value: "mumbai", label: "With flights (Mumbai – Mumbai)" },
  { value: "pune", label: "With flights (Pune – Pune)" },
  { value: "joining-leaving", label: "Without flights (Joining / Leaving)" },
];

const fareFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function dateParts(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: "UTC" }).format(date),
    weekday: new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" }).format(date).toUpperCase(),
    month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" }).format(date),
    year: new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "UTC" }).format(date),
  };
}

export default function PackageDepartureDates({ packageId, dates, basePrice, withFlightsPrice, withFlightsPricePune, noFlights = false }: {
  packageId: string;
  dates: PackageDepartureDate[];
  /** Land-only price, shown on dates without a fare of their own. */
  basePrice?: string;
  /** "With flights" prices from admin, shown on Mumbai / Pune dates without a fare of their own. */
  withFlightsPrice?: string;
  withFlightsPricePune?: string;
  /** Every date is without flights, so there is nothing to filter by. */
  noFlights?: boolean;
}) {
  const [filter, setFilter] = useState<DepartureFilter>("all");
  if (!dates.length) return null;

  const visible = filter === "all" ? dates : dates.filter((date) => date.departureType === filter);
  const months = new Map<string, PackageDepartureDate[]>();
  visible.forEach((date) => {
    const key = date.startDate.slice(0, 7);
    months.set(key, [...(months.get(key) || []), date]);
  });
  const hasCelebrations = visible.some((date) => date.highlight === "celebration");

  return (
    <section id="departure-dates" className="scroll-mt-28">
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-dark">Plan your journey</span>
      <h2 className="mt-3 font-heading text-3xl font-extrabold text-primary sm:text-4xl">Departure dates</h2>
      <p className="mt-3 text-sm text-foreground-muted">Choose a departure to start your booking request.</p>

      <div className="mt-6 overflow-hidden rounded-xl border border-primary/15 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-primary sm:px-7">
          {filter === "all" ? "All departure dates" : filters.find((item) => item.value === filter)?.label} ({visible.length})
        </div>

        {noFlights ? null : <div className="flex flex-wrap gap-2.5 px-4 py-3 sm:px-7">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              aria-pressed={filter === item.value}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${filter === item.value ? "border-blue-700 bg-blue-50 text-blue-900" : "border-slate-200 bg-slate-100 text-slate-600 hover:border-blue-400"}`}
            >
              <span aria-hidden="true" className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] leading-none ${filter === item.value ? "border-blue-800 bg-blue-800 text-white" : "border-slate-500 bg-white"}`}>{filter === item.value ? "✓" : null}</span>
              {item.label}
            </button>
          ))}
        </div>}

        <div className={`flex flex-wrap items-center justify-between gap-2 px-4 pb-5 text-xs font-medium text-blue-800 sm:px-7 ${noFlights ? "pt-4" : ""}`}>
          <span>Find the departure that works for you</span>
          {hasCelebrations ? <span className="flex items-center gap-1.5 text-violet-700"><span className="h-2 w-2 rounded-sm bg-violet-600" /> Celebrations</span> : null}
        </div>

        <div className="max-h-[29rem] space-y-6 overflow-y-auto px-4 pb-6 sm:px-7">
          {visible.length === 0 ? <p className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-foreground-muted">No departures in this category yet.</p> : null}
          {[...months.entries()].map(([month, monthDates]) => {
            const { month: monthName, year } = dateParts(monthDates[0].startDate);
            return <div key={month} className="flex items-start gap-3">
              <div className="flex h-[66px] w-12 shrink-0 flex-col items-center justify-center rounded-md bg-slate-600 text-[10px] font-bold text-white"><span>{monthName}</span><span>{year}</span></div>
              <div className="flex flex-wrap gap-x-3 gap-y-6">
                {monthDates.map((date) => {
                  const { weekday, day } = dateParts(date.startDate);
                  const soldOut = Boolean(date.soldOut || date.seatsLeft === 0);
                  const lowest = date.highlight === "lowest-price" && !soldOut;
                  const typePrice = date.departureType === "mumbai" ? withFlightsPrice || basePrice : date.departureType === "pune" ? withFlightsPricePune || basePrice : basePrice;
                  const fare = date.fare !== undefined ? `₹${fareFormat.format(date.fare)}*` : typePrice ? `From ${typePrice}` : "Ask for fare";
                  const card = <>
                    {date.seatsLeft !== undefined && date.seatsLeft > 0 && !soldOut ? <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-red-500 px-1 py-0.5 text-[10px] font-bold leading-none text-white">{date.seatsLeft} {date.seatsLeft === 1 ? "seat" : "seats"}</span> : null}
                    <span className={`block border-b px-1 py-1.5 text-[11px] font-medium ${lowest ? "border-green-400 bg-green-500 text-white" : "border-slate-200 bg-slate-50 text-slate-600"}`}>{weekday} <strong>{day}</strong></span>
                    <span className={`block min-h-9 px-1 py-2 text-[10px] font-semibold ${lowest ? "bg-green-600 text-white" : "text-primary"}`}>{fare}</span>
                    {soldOut ? <span className="block bg-slate-300 py-0.5 text-[9px] font-bold uppercase text-slate-700">Sold out</span> : null}
                  </>;
                  return <div key={date.startDate} className="w-[78px] text-center">
                    {soldOut ? <div aria-label={`${formatPackageDate(date)} sold out`} className="relative overflow-visible rounded border border-slate-200 opacity-65">{card}</div> : <Link aria-label={`Book this date: ${formatPackageDate(date)}`} title={formatPackageDate(date)} href={packageDateBookingHref(packageId, date.startDate, date.departureType)} className={`relative block rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${lowest ? "border-green-600" : date.seatsLeft !== undefined && date.seatsLeft > 0 ? "border-red-400 hover:border-red-600" : "border-slate-300 hover:border-blue-700"}`}>{card}</Link>}
                    {date.note ? <p className={`mt-1 text-[10px] leading-3 ${date.highlight === "celebration" ? "text-violet-700" : lowest ? "text-green-700" : "text-blue-800"}`}>{date.note}</p> : date.departureType === "joining-leaving" ? <p className="mt-1 text-[10px] leading-3 text-blue-800">Without flights</p> : date.departureType === "mumbai" ? <p className="mt-1 text-[10px] leading-3 text-blue-800">With flights</p> : date.departureType === "pune" ? <p className="mt-1 text-[10px] leading-3 text-blue-800">With flights (Pune)</p> : null}
                  </div>;
                })}
              </div>
            </div>;
          })}
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-foreground-muted">*Taxes applicable. Fares and seat availability are confirmed before booking.</p>
    </section>
  );
}
