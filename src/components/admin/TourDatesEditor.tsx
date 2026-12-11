"use client";

import type { PackageDepartureDate } from "@/data/mockData";

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-primary focus:border-accent focus:outline-none";

export default function TourDatesEditor({ values, onChange }: {
  values: PackageDepartureDate[];
  onChange: (dates: PackageDepartureDate[]) => void;
}) {
  const patch = (index: number, update: Partial<PackageDepartureDate>) => onChange(values.map((date, i) => i === index ? { ...date, ...update } : date));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h5 className="font-bold text-primary">Departure dates</h5>
          <p className="mt-1 text-xs leading-5 text-foreground-muted">Add each departure and its optional fare, availability, origin, and event label for the itinerary date picker.</p>
        </div>
        <button type="button" onClick={() => onChange([...values, { startDate: "", endDate: "" }])} className="rounded-full bg-sand-dark px-3 py-2 text-xs font-bold text-primary hover:bg-gold">+ Add departure date</button>
      </div>
      {values.length === 0 ? <p className="rounded-xl border border-dashed border-slate-200 px-4 py-3 text-xs text-foreground-muted">No fixed dates yet. Travellers can still request their preferred dates.</p> : null}
      {values.map((date, index) => (
        <div key={index} className="grid gap-3 rounded-2xl border border-slate-100 bg-sand/50 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Start date</span><input type="date" aria-label={`Departure ${index + 1} start date`} value={date.startDate} onChange={(event) => patch(index, { startDate: event.target.value })} className={inputClass} /></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">End date (optional)</span><input type="date" aria-label={`Departure ${index + 1} end date`} min={date.startDate || undefined} value={date.endDate || ""} onChange={(event) => patch(index, { endDate: event.target.value })} className={inputClass} /></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Departure type</span><select aria-label={`Departure ${index + 1} type`} value={date.departureType || ""} onChange={(event) => patch(index, { departureType: event.target.value as PackageDepartureDate["departureType"] })} className={inputClass}><option value="">Unspecified</option><option value="mumbai">With flights (Mumbai – Mumbai)</option><option value="pune">With flights (Pune – Pune)</option><option value="joining-leaving">Without flights (Joining / Leaving)</option></select></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Fare per person (₹)</span><input type="number" min="0" step="1" aria-label={`Departure ${index + 1} fare`} value={date.fare ?? ""} onChange={(event) => patch(index, { fare: event.target.value === "" ? undefined : Number(event.target.value) })} className={inputClass} placeholder="Optional" /></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Seats left</span><input type="number" min="0" step="1" aria-label={`Departure ${index + 1} seats left`} value={date.seatsLeft ?? ""} onChange={(event) => patch(index, { seatsLeft: event.target.value === "" ? undefined : Number(event.target.value) })} className={inputClass} placeholder="Unknown" /></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Card label</span><input aria-label={`Departure ${index + 1} note`} value={date.note || ""} onChange={(event) => patch(index, { note: event.target.value })} className={inputClass} placeholder="e.g. New Year" /></label>
          <label className="space-y-1.5"><span className="text-xs font-bold text-primary">Highlight</span><select aria-label={`Departure ${index + 1} highlight`} value={date.highlight || ""} onChange={(event) => patch(index, { highlight: event.target.value as PackageDepartureDate["highlight"] })} className={inputClass}><option value="">None</option><option value="lowest-price">Lowest price</option><option value="celebration">Celebration</option></select></label>
          <div className="flex items-end gap-3"><label className="flex min-h-11 items-center gap-2 text-xs font-bold text-primary"><input type="checkbox" aria-label={`Departure ${index + 1} sold out`} checked={Boolean(date.soldOut)} onChange={(event) => patch(index, { soldOut: event.target.checked })} className="accent-accent" />Sold out</label><button type="button" aria-label={`Remove departure ${index + 1}`} onClick={() => onChange(values.filter((_, i) => i !== index))} className="ml-auto rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-foreground-muted hover:text-accent">Remove</button></div>
        </div>
      ))}
    </div>
  );
}
