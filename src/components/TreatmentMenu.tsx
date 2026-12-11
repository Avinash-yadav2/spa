"use client";

import { useState } from "react";
import { CATEGORIES, TREATMENTS, type Duration, type TreatmentCategory } from "@/data/spaData";
import TreatmentCard from "./TreatmentCard";

export default function TreatmentMenu({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [cat, setCat] = useState<TreatmentCategory>("All");
  const [duration, setDuration] = useState<Duration>(60);
  const list = (cat === "All" ? TREATMENTS : TREATMENTS.filter((t) => t.category === cat)).slice(0, limit);
  const dIdx = [60, 90, 120].indexOf(duration);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        {showFilters ? (
          <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {CATEGORIES.map((c) => {
              const count = c === "All" ? TREATMENTS.length : TREATMENTS.filter((t) => t.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`group flex shrink-0 items-center gap-2 border px-4 py-2.5 text-xs font-medium tracking-wide transition-all ${
                    cat === c ? "border-emeraldDeep bg-emeraldDeep text-ivory" : "border-mist text-ink hover:border-emeraldDeep"
                  }`}
                >
                  {c}
                  <span className={`text-[10px] ${cat === c ? "text-goldSoft" : "text-slateMuted"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        ) : <span />}

        <div className="relative flex self-start border border-mist bg-sage p-1 md:self-auto" role="group" aria-label="Session length">
          <span
            className="absolute inset-y-1 w-[calc((100%-0.5rem)/3)] bg-emeraldDeep transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${dIdx * 100}%)` }}
          />
          {([60, 90, 120] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              aria-pressed={duration === d}
              className={`relative z-10 w-20 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${duration === d ? "text-ivory" : "text-slateMuted hover:text-ink"}`}
            >
              {d} min
            </button>
          ))}
        </div>
      </div>

      <div key={cat} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t, i) => (
          <TreatmentCard key={t.slug} t={t} duration={duration} index={i} />
        ))}
      </div>
    </div>
  );
}
