"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY, type GalleryItem } from "@/data/spaData";
import { ArrowLeft, ArrowRight, CloseIcon, PlusIcon } from "./ui/Icons";

const FILTERS = ["All", "Massage", "Ayurveda", "Facials", "Couples", "Interiors", "Rituals"] as const;

export default function GalleryGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const items: GalleryItem[] = (filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter)).slice(0, limit);

  const go = useCallback((dir: number) => setOpen((o) => (o === null ? o : (o + dir + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, go]);

  const current = open !== null ? items[open] : null;

  return (
    <div>
      {showFilters && (
        <div className="no-scrollbar -mx-5 mb-10 flex gap-6 overflow-x-auto border-b border-mist px-5 sm:mx-0 sm:px-0">
          {FILTERS.map((f) => {
            const count = f === "All" ? GALLERY.length : GALLERY.filter((g) => g.category === f).length;
            return (
              <button key={f} type="button" onClick={() => setFilter(f)}
                className={`relative shrink-0 pb-4 text-sm transition-colors ${filter === f ? "text-emeraldDeep" : "text-slateMuted hover:text-ink"}`}>
                {f} <sup className="text-[9px] text-gold">{count}</sup>
                <span className={`absolute inset-x-0 -bottom-px h-[2px] bg-gold transition-transform duration-300 ${filter === f ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            );
          })}
        </div>
      )}

      <div key={filter} className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((g, i) => (
          <button key={g.src + i} type="button" onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden bg-sage text-left animate-fadeIn" style={{ animationDelay: `${(i % 9) * 50}ms` }}>
            <div className={`relative w-full ${g.tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
              <Image src={g.src} alt={`${g.title} — ${g.caption}`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
            </div>
            <div className="absolute inset-0 bg-emeraldInk/0 transition-colors duration-500 group-hover:bg-emeraldInk/45" />
            <span className="absolute right-4 top-4 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-ivory text-emeraldDeep opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <PlusIcon />
            </span>
            <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-goldSoft">{g.category}</p>
              <p className="mt-1 font-serif text-2xl">{g.title}</p>
              <p className="text-xs text-ivory/75">{g.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {limit && (
        <div className="mt-10 text-center">
          <Link href="/gallery" className="btn-ghost-dark">View full gallery · {GALLERY.length} photos <ArrowRight /></Link>
        </div>
      )}

      {current && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[80] flex animate-fadeIn flex-col bg-emeraldInk text-ivory"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}>
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-serif text-lg"><span className="text-gold">{String(open + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}</p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="flex h-11 w-11 items-center justify-center border border-ivory/20 transition-transform hover:rotate-90"><CloseIcon /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
            <div key={current.src} className="relative h-full max-h-[70vh] w-full max-w-5xl animate-fadeIn">
              <Image src={current.src} alt={current.title} fill sizes="90vw" className="object-contain" />
            </div>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 hover:bg-ivory hover:text-emeraldDeep sm:flex"><ArrowLeft /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 hover:bg-ivory hover:text-emeraldDeep sm:flex"><ArrowRight /></button>
          </div>
          <div className="px-5 pb-3 pt-4 text-center sm:px-8">
            <p className="eyebrow">{current.category}</p>
            <p className="mt-1 font-serif text-3xl">{current.title}</p>
            <p className="text-sm text-ivory/60">{current.caption}</p>
          </div>
          <div className="no-scrollbar flex justify-start gap-2 overflow-x-auto px-5 pb-6 sm:justify-center">
            {items.map((g, i) => (
              <button key={g.src + i} type="button" onClick={() => setOpen(i)} className={`relative h-14 w-20 shrink-0 overflow-hidden transition-all ${i === open ? "ring-2 ring-gold" : "opacity-40 hover:opacity-80"}`}>
                <Image src={g.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
