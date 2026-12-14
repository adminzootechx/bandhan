"use client";

import { useState } from "react";
import { ImagePlus, Images, RotateCcw, Trash2, Upload } from "lucide-react";
import { useCollection } from "@/lib/admin/store";
import type { GalleryItem } from "@/data/mockData";
import { useImageUpload } from "./useImageUpload";

interface DayPhotoFieldProps {
  dayNumber: number;
  /** The saved choice: a photo, "" for none, or undefined for automatic. */
  value: string | undefined;
  /** The gallery photo this day shows when nothing is chosen. */
  automatic?: string;
  /** This package's own photos, offered first in the picker. */
  packagePhotos: string[];
  onChange: (image: string | undefined) => void;
}

const buttonClass =
  "inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-primary transition-colors hover:border-primary disabled:opacity-50";

/** Chooses the photo for one itinerary day. */
export default function DayPhotoField({ dayNumber, value, automatic, packagePhotos, onChange }: DayPhotoFieldProps) {
  const { items: library } = useCollection<GalleryItem>("gallery");
  const [pickerOpen, setPickerOpen] = useState(false);
  const { uploading, dragActive, error, dropHandlers, fileInput, pick } = useImageUpload(false, (urls) => onChange(urls[0]));

  const shown = value ?? automatic ?? "";
  const status = value ? "Chosen for this day" : value === "" ? "No photo on this day" : automatic ? "Automatic, from the tour gallery" : "No photo yet";
  const choices = [...new Set([...packagePhotos, ...library.map((item) => item.image)])].filter(Boolean);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <button
          type="button"
          onClick={pick}
          disabled={uploading > 0}
          aria-label={`Upload a photo for day ${dayNumber}`}
          {...dropHandlers}
          className={`relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border bg-slate-50 ${shown ? "border-slate-200" : "border-2 border-dashed border-slate-300"} ${dragActive ? "ring-2 ring-accent ring-offset-2" : ""}`}
        >
          {shown ? (
            // Older photos may be links on any host, so this preview bypasses next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shown} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold text-foreground-muted">
              <ImagePlus size={20} aria-hidden="true" /> Add photo
            </span>
          )}
          {uploading > 0 && <span className="absolute inset-0 flex items-center justify-center bg-primary/70 text-xs font-bold text-white">Uploading…</span>}
        </button>

        <div className="min-w-0 sm:flex-1">
          <p className="text-sm font-bold text-primary">Photo for day {dayNumber}</p>
          <p className="mt-0.5 text-xs text-foreground-muted">{status}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" onClick={pick} disabled={uploading > 0} className={buttonClass}>
              <Upload size={14} aria-hidden="true" /> Upload photo
            </button>
            <button type="button" onClick={() => setPickerOpen((open) => !open)} aria-expanded={pickerOpen} disabled={uploading > 0} className={buttonClass}>
              <Images size={14} aria-hidden="true" /> {pickerOpen ? "Hide photos" : "Choose a photo"}
            </button>
            {shown && (
              <button type="button" onClick={() => onChange("")} disabled={uploading > 0} className={buttonClass}>
                <Trash2 size={14} aria-hidden="true" /> Remove
              </button>
            )}
            {value !== undefined && automatic && (
              <button type="button" onClick={() => onChange(undefined)} disabled={uploading > 0} className={buttonClass}>
                <RotateCcw size={14} aria-hidden="true" /> Use automatic photo
              </button>
            )}
          </div>
          {error && <p role="alert" className="mt-2 text-xs font-medium text-accent-dark">{error}</p>}
        </div>
      </div>
      {fileInput}

      {pickerOpen && (
        <div className="mt-3 grid max-h-56 grid-cols-3 gap-2 overflow-y-auto border-t border-slate-100 pt-3 sm:grid-cols-6">
          {choices.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => {
                onChange(image);
                setPickerOpen(false);
              }}
              aria-label={`Use photo ${index + 1} for day ${dayNumber}`}
              aria-pressed={image === shown}
              className={`aspect-[4/3] overflow-hidden rounded-lg border-2 ${image === shown ? "border-accent" : "border-transparent hover:border-primary/40"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
          {choices.length === 0 && <p className="col-span-full text-xs text-foreground-muted">No saved photos yet. Upload one instead.</p>}
        </div>
      )}
    </div>
  );
}
