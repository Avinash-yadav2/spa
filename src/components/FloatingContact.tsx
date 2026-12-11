"use client";

import { useEffect, useState } from "react";
import { SITE, waLink } from "@/data/spaData";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { openPlanner } from "./VisitPlanner";

export default function FloatingContact() {
  const [show, setShow] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t1 = setTimeout(() => setHint(true), 6000);
    const t2 = setTimeout(() => setHint(false), 14000);
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const wa = waLink("Hi Aaranya, I'd like to book a spa appointment.");

  return (
    <>
      {/* Desktop floating bubbles */}
      <div className={`fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 transition-all duration-500 md:flex ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <div className={`mr-1 max-w-[220px] border border-mist bg-ivory px-4 py-3 text-xs text-ink shadow-xl transition-all duration-500 ${hint ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0"}`}>
          <p className="font-medium text-emeraldDeep">Need a slot tonight?</p>
          <p className="mt-0.5 text-slateMuted">Message us — we usually reply within 5 minutes.</p>
        </div>
        <a href={SITE.phoneHref} aria-label="Call" className="flex h-12 w-12 items-center justify-center bg-emeraldDeep text-ivory shadow-lg transition-transform hover:-translate-y-0.5">
          <PhoneIcon width={18} height={18} />
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A55] text-ivory shadow-xl transition-transform hover:scale-105">
          <span className="absolute inset-0 animate-pulseRing rounded-full bg-[#1F7A55]" />
          <WhatsAppIcon width={26} height={26} className="relative" />
        </a>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-mist bg-ivory/95 backdrop-blur md:hidden">
        <a href={SITE.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emeraldDeep">
          <PhoneIcon width={18} height={18} /> Call
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 bg-[#1F7A55] py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory">
          <WhatsAppIcon width={18} height={18} /> WhatsApp
        </a>
        <button type="button" onClick={() => openPlanner()} className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
          <span className="text-base leading-[18px]">✦</span> Plan visit
        </button>
      </div>
    </>
  );
}
