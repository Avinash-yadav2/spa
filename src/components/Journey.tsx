"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JOURNEY } from "@/data/spaData";

const IMGS = ["/images/spa-apothecary.jpg", "/images/kansa-detail.jpg", "/images/ayurveda-therapy.jpg", "/images/massage-hands.jpg", "/images/pool-corridor.jpg"];

export default function Journey() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-sage">
          {IMGS.map((src, i) => (
            <Image key={src} src={src} alt="" fill sizes="50vw" className={`object-cover transition-all duration-1000 ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
          ))}
          <div className="absolute bottom-0 left-0 bg-ivory px-6 py-4">
            <span className="font-serif text-6xl text-emeraldDeep">{JOURNEY[active].step}</span>
          </div>
        </div>
      </div>
      <ol className="relative border-l border-mist">
        {JOURNEY.map((j, i) => (
          <li
            key={j.step}
            ref={(el) => { refs.current[i] = el; }}
            data-i={i}
            onMouseEnter={() => setActive(i)}
            className="relative py-10 pl-10 lg:py-16"
          >
            <span className={`absolute -left-[5px] top-12 h-2.5 w-2.5 rounded-full transition-all duration-500 lg:top-[72px] ${i === active ? "scale-150 bg-gold" : "bg-mist"}`} />
            <p className={`font-serif text-lg transition-colors ${i === active ? "text-gold" : "text-slateMuted"}`}>{j.step}</p>
            <h3 className={`mt-1 font-serif text-4xl transition-colors duration-500 sm:text-5xl ${i === active ? "text-emeraldDeep" : "text-emeraldDeep/35"}`}>{j.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slateMuted">{j.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
