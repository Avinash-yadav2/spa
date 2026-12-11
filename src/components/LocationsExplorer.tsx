"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LOCATIONS, waLink } from "@/data/spaData";
import OpenStatus from "./OpenStatus";
import { ArrowRight, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";

export default function LocationsExplorer() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"photo" | "map">("photo");
  const loc = LOCATIONS[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div className="flex flex-col">
        {LOCATIONS.map((l, i) => (
          <button
            key={l.slug}
            type="button"
            onClick={() => setActive(i)}
            className={`group flex items-center justify-between border-b border-mist py-6 text-left transition-all ${i === 0 ? "border-t" : ""}`}
          >
            <span>
              <span className={`block text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors ${i === active ? "text-gold" : "text-slateMuted"}`}>0{i + 1}</span>
              <span className={`mt-1 block font-serif text-4xl transition-all duration-500 sm:text-5xl ${i === active ? "translate-x-2 italic text-emeraldDeep" : "text-emeraldDeep/40 group-hover:text-emeraldDeep/70"}`}>
                {l.area}
              </span>
            </span>
            <ArrowRight className={`h-6 w-6 transition-all duration-500 ${i === active ? "text-gold opacity-100" : "-translate-x-3 opacity-0"}`} />
          </button>
        ))}

        <div key={loc.slug} className="mt-8 animate-fadeIn space-y-4 text-sm text-slateMuted">
          <OpenStatus opens={loc.opens} closes={loc.closes} />
          <p className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-gold" /> {loc.address}</p>
          <p className="flex gap-3"><ClockIcon className="mt-0.5 shrink-0 text-gold" /> {loc.hours}</p>
          <p className="text-xs">{loc.suites} · {loc.parking}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            <a href={loc.phoneHref} className="btn-dark"><PhoneIcon /> {loc.phoneDisplay}</a>
            <a href={waLink(`Hi Aaranya ${loc.area}, I'd like to book an appointment.`, loc.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon /> WhatsApp</a>
            <Link href={`/locations/${loc.slug}`} className="btn text-emeraldDeep hover:text-gold">Visit page <ArrowRight /></Link>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden bg-sage lg:aspect-auto lg:h-full lg:min-h-[520px]">
          {view === "photo" ? (
            LOCATIONS.map((l, i) => (
              <Image key={l.slug} src={l.image} alt={`${l.name} interior`} fill sizes="(max-width:1024px) 100vw, 55vw"
                className={`object-cover transition-all duration-1000 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))
          ) : (
            <iframe
              key={loc.slug}
              title={`Map of ${loc.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[60%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
          <div className="absolute left-4 top-4 flex bg-ivory p-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
            {(["photo", "map"] as const).map((v) => (
              <button key={v} type="button" onClick={() => setView(v)} className={`px-4 py-2 transition-colors ${view === v ? "bg-emeraldDeep text-ivory" : "text-slateMuted hover:text-ink"}`}>
                {v}
              </button>
            ))}
          </div>
          {view === "photo" && (
            <div className="absolute bottom-0 right-0 max-w-xs bg-ivory p-5">
              <p className="eyebrow">Highlights</p>
              <ul key={loc.slug} className="mt-3 animate-fadeIn space-y-1.5 text-sm text-ink">
                {loc.highlights.map((h) => <li key={h} className="flex items-center gap-2"><span className="h-1 w-1 bg-gold" />{h}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
