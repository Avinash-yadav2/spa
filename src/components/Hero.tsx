"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE, waLink } from "@/data/spaData";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "./ui/Icons";

const SLIDES = [
  { src: "/images/hero-banner.jpg", label: "Aromatherapy back ritual", place: "Garden suite · Bandra West", pos: "object-[70%_center]" },
  { src: "/images/hero-sanctuary.jpg", label: "Travertine reflection pool", place: "Flagship · Bandra West", pos: "object-center" },
  { src: "/images/couple-suite.jpg", label: "Sunken limestone bath", place: "Couple suite · Juhu", pos: "object-center" },
];
const DURATION = 7000;

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-emeraldInk text-ivory">
      {SLIDES.map((s, i) => (
        <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === active ? "opacity-100" : "opacity-0"}`}>
          <Image
            src={s.src}
            alt={s.label}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${s.pos} ${i === active ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-emeraldInk/90 via-emeraldInk/55 to-emeraldInk/10" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-emeraldInk/80 to-transparent" />

      <div className="container-x relative flex flex-1 flex-col justify-center pb-28 pt-32">
        <p className="eyebrow overflow-hidden"><span className="inline-block animate-rise">Bandra West · Juhu · Lower Parel</span></p>
        <h1 className="h-display mt-5 max-w-4xl text-[clamp(3.2rem,9vw,8rem)]">
          {["Slow down.", "Breathe in.", "Come home."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span className={`inline-block animate-rise ${i === 2 ? "italic text-goldSoft" : ""}`} style={{ animationDelay: `${150 + i * 140}ms` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-7 max-w-xl animate-fadeIn text-base leading-relaxed text-ivory/85 sm:text-lg" style={{ animationDelay: "700ms" }}>
          Certified therapists, authentic Ayurveda and private couple suites — Mumbai&apos;s quietest two hours, one message away.
        </p>
        <div className="mt-9 flex animate-fadeIn flex-wrap gap-3" style={{ animationDelay: "900ms" }}>
          <a href={waLink("Hi Aaranya, I'd like to book a spa appointment.")} target="_blank" rel="noopener noreferrer" className="btn-wa">
            <WhatsAppIcon /> Book on WhatsApp
          </a>
          <a href={SITE.phoneHref} className="btn-ghost-light"><PhoneIcon /> Call {SITE.phoneDisplay}</a>
          <Link href="/treatments" className="btn group text-ivory/90 hover:text-goldSoft">
            Explore menu <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Slide controls */}
      <div className="container-x relative flex items-end justify-between gap-6 pb-8">
        <div className="flex w-full max-w-md gap-3">
          {SLIDES.map((s, i) => (
            <button key={s.src} type="button" onClick={() => setActive(i)} className="group flex-1 text-left" aria-label={`Show ${s.label}`}>
              <span className="relative block h-[2px] w-full overflow-hidden bg-ivory/25">
                <span
                  key={`${active}-${i}`}
                  className="absolute inset-y-0 left-0 bg-gold"
                  style={{
                    width: i < active ? "100%" : "0%",
                    animation: i === active ? `grow ${DURATION}ms linear forwards` : undefined,
                  }}
                />
              </span>
              <span className={`mt-2 hidden text-[10px] uppercase tracking-[0.2em] transition-colors sm:block ${i === active ? "text-ivory" : "text-ivory/50 group-hover:text-ivory/80"}`}>
                0{i + 1} · {s.label}
              </span>
            </button>
          ))}
        </div>
        <div className="hidden flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/60 md:flex">
          <span className="flex h-9 w-5 justify-center rounded-full border border-ivory/40 pt-1.5">
            <span className="h-1.5 w-1 animate-scrollDot rounded-full bg-ivory" />
          </span>
          Scroll
        </div>
      </div>
      <style>{`@keyframes grow{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}
