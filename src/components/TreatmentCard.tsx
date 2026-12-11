"use client";

import Image from "next/image";
import Link from "next/link";
import { inr, waLink, type Duration, type Treatment } from "@/data/spaData";
import { ArrowRight, WhatsAppIcon } from "./ui/Icons";
import { openPlanner } from "./VisitPlanner";

export default function TreatmentCard({ t, duration = 60, index = 0 }: { t: Treatment; duration?: Duration; index?: number }) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden bg-ivory animate-fadeIn"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link href={`/treatments/${t.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-sage">
        <Image
          src={t.image}
          alt={`${t.name} at Aaranya Sanctuary Mumbai`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emeraldInk/90 via-emeraldInk/20 to-transparent" />
        {t.badge && (
          <span className="absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emeraldDeep">{t.badge}</span>
        )}
        <span className="absolute right-4 top-4 flex h-10 w-10 -translate-y-2 items-center justify-center rounded-full bg-gold text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowRight />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-goldSoft">{t.category}</p>
          <h3 className="mt-2 font-serif text-3xl leading-tight">{t.name}</h3>
          <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <ul className="mt-3 space-y-1 text-xs text-ivory/85">
                {t.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2"><span className="h-1 w-1 bg-gold" /> {b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-3 border-x border-b border-mist px-5 py-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slateMuted">{duration} min</p>
          <p key={duration} className="animate-fadeIn font-serif text-2xl text-emeraldDeep">{inr(t.prices[duration])}</p>
        </div>
        <div className="flex gap-2">
          <a
            href={waLink(`Hi Aaranya, I'd like to book ${t.name} (${duration} min). Please share available slots.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp to book ${t.name}`}
            className="flex h-11 w-11 items-center justify-center bg-[#1F7A55] text-ivory transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon width={18} height={18} />
          </a>
          <button type="button" onClick={() => openPlanner({ treatment: t.name, duration })} className="btn-dark !px-4 !py-3">
            Book
          </button>
        </div>
      </div>
    </article>
  );
}
