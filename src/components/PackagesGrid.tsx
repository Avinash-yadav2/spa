"use client";

import Image from "next/image";
import { PACKAGES, inr, waLink } from "@/data/spaData";
import Reveal from "./ui/Reveal";
import { WhatsAppIcon } from "./ui/Icons";
import { openPlanner } from "./VisitPlanner";

export default function PackagesGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PACKAGES.map((p, i) => (
        <Reveal key={p.slug} delay={i * 120}>
          <article id={p.slug} className={`group relative flex h-full scroll-mt-28 flex-col overflow-hidden ${i === 1 ? "bg-emeraldDeep text-ivory" : "border border-mist bg-ivory text-ink"}`}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image src={p.image} alt={p.title} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <span className="absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emeraldDeep">{p.duration}</span>
              {i === 1 && <span className="absolute right-4 top-4 bg-gold px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">Most loved</span>}
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="eyebrow">{p.eyebrow}</p>
              <h3 className="mt-2 font-serif text-3xl leading-tight">{p.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-ivory/75" : "text-slateMuted"}`}>{p.description}</p>
              <ul className={`mt-5 space-y-3 border-t pt-5 text-sm ${i === 1 ? "border-ivory/15" : "border-mist"}`}>
                {p.includes.map((x, k) => (
                  <li key={x} className="flex gap-3">
                    <span className="font-serif text-gold">0{k + 1}</span>{x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-4xl">{inr(p.price)}</span>
                  <span className={`text-xs ${i === 1 ? "text-ivory/60" : "text-slateMuted"}`}>{p.priceNote}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <a href={waLink(`Hi Aaranya, I'm interested in the ${p.title} package. Please share available slots.`)} target="_blank" rel="noopener noreferrer" className="btn-wa !px-3">
                    <WhatsAppIcon /> Enquire
                  </a>
                  <button type="button" onClick={() => openPlanner({ treatment: p.title })} className={i === 1 ? "btn-gold !px-3" : "btn-dark !px-3"}>Book</button>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
