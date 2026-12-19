"use client";

import { useState } from "react";

interface TourOrderControlProps {
  title: string;
  position: number;
  total: number;
  disabled: boolean;
  onMove: (position: number) => void;
}

const arrowClass =
  "flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-primary hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-slate-200 disabled:hover:text-primary";

/** Arrows for small moves, and a number box to jump straight to a position. */
export default function TourOrderControl({ title, position, total, disabled, onMove }: TourOrderControlProps) {
  const [typed, setTyped] = useState<string | null>(null);

  const commit = () => {
    const next = Number(typed);
    setTyped(null);
    if (!typed?.trim() || !Number.isFinite(next)) return;
    const target = Math.min(Math.max(Math.round(next), 1), total);
    if (target !== position) onMove(target);
  };

  return (
    <div className="flex items-center gap-1.5">
      <input
        type="text"
        inputMode="numeric"
        value={typed ?? String(position)}
        disabled={disabled}
        aria-label={`Position of ${title}`}
        onFocus={(event) => event.target.select()}
        onChange={(event) => setTyped(event.target.value.replace(/\D/g, ""))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
        className="h-8 w-11 rounded-md border border-slate-200 bg-white text-center text-xs font-bold text-primary focus:border-accent focus:outline-none disabled:opacity-50"
      />
      <button type="button" onClick={() => onMove(position - 1)} disabled={disabled || position === 1} className={arrowClass} aria-label={`Move ${title} up`}>↑</button>
      <button type="button" onClick={() => onMove(position + 1)} disabled={disabled || position === total} className={arrowClass} aria-label={`Move ${title} down`}>↓</button>
    </div>
  );
}
