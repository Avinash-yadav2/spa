"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/data/spaData";
import { ArrowLeft, ArrowRight, StarIcon } from "./ui/Icons";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = TESTIMONIALS.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), 6500);
    return () => clearTimeout(id);
  }, [i, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = TESTIMONIALS[i];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
      className="relative"
    >
      <span aria-hidden className="pointer-events-none absolute -top-16 left-0 font-serif text-[12rem] leading-none text-gold/20">“</span>
      <div key={t.id} className="relative animate-fadeIn">
        <div className="flex gap-1 text-gold">{Array.from({ length: t.rating }).map((_, k) => <StarIcon key={k} />)}</div>
        <blockquote className="mt-6 max-w-4xl font-serif text-3xl leading-[1.25] text-emeraldDeep sm:text-4xl lg:text-5xl">
          {t.quote}
        </blockquote>
        <div className="mt-8">
          <p className="font-medium text-ink">{t.guest}</p>
          <p className="text-xs uppercase tracking-[0.18em] text-slateMuted">{t.location} · {t.treatment}</p>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex flex-1 gap-2">
          {TESTIMONIALS.map((x, k) => (
            <button key={x.id} type="button" onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className="h-8 flex-1 max-w-16">
              <span className={`block h-[2px] transition-colors duration-500 ${k === i ? "bg-gold" : "bg-mist"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex h-12 w-12 items-center justify-center border border-mist text-emeraldDeep transition-colors hover:bg-emeraldDeep hover:text-ivory"><ArrowLeft /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex h-12 w-12 items-center justify-center border border-mist text-emeraldDeep transition-colors hover:bg-emeraldDeep hover:text-ivory"><ArrowRight /></button>
        </div>
      </div>
    </div>
  );
}
