"use client";

import { useState } from "react";
import { SITE, inr, waLink, type Duration, type Treatment } from "@/data/spaData";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { openPlanner } from "./VisitPlanner";

export default function TreatmentBooking({ t }: { t: Treatment }) {
  const [d, setD] = useState<Duration>(90);
  return (
    <div className="border border-mist bg-ivory p-7 shadow-[0_30px_60px_-30px_rgba(20,61,52,.25)]">
      <p className="eyebrow">Choose your time</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {([60, 90, 120] as const).map((x) => (
          <button key={x} type="button" onClick={() => setD(x)} aria-pressed={d === x}
            className={`border py-4 text-center transition-all ${d === x ? "border-emeraldDeep bg-emeraldDeep text-ivory" : "border-mist hover:border-emeraldDeep"}`}>
            <span className="block font-serif text-3xl">{x}</span>
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">min</span>
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-baseline justify-between border-t border-mist pt-6">
        <span className="text-xs uppercase tracking-[0.2em] text-slateMuted">{t.category === "Couple Rituals" ? "Per couple" : "Per guest"}</span>
        <span key={d} className="animate-fadeIn font-serif text-5xl text-emeraldDeep">{inr(t.prices[d])}</span>
      </div>
      <div className="mt-6 grid gap-2">
        <a href={waLink(`Hi Aaranya, I'd like to book ${t.name} (${d} min). Please share available slots.`)} target="_blank" rel="noopener noreferrer" className="btn-wa !py-4">
          <WhatsAppIcon /> Book on WhatsApp
        </a>
        <div className="grid grid-cols-2 gap-2">
          <a href={SITE.phoneHref} className="btn-dark"><PhoneIcon /> Call</a>
          <button type="button" onClick={() => openPlanner({ treatment: t.name, duration: d })} className="btn-ghost-dark">Plan visit</button>
        </div>
      </div>
      <p className="mt-4 text-center text-[11px] text-slateMuted">Pay after your treatment · No advance needed</p>
    </div>
  );
}
