"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TREATMENTS, inr, waLink, type Duration } from "@/data/spaData";
import { ArrowLeft, ArrowRight, WhatsAppIcon } from "./ui/Icons";

const NEEDS = [
  { id: "tension", label: "Release tension", hint: "Knots, stiff neck, sore back", picks: ["deep-tissue-recovery", "balinese-heritage-massage", "warm-herbal-potli"] },
  { id: "switch-off", label: "Switch off completely", hint: "Busy mind, poor sleep", picks: ["swedish-calm-therapy", "ayurvedic-abhyanga-kansa"] },
  { id: "glow", label: "Glow & refresh skin", hint: "Dull, tired, puffy", picks: ["botanical-sculpt-gua-sha", "saffron-kansa-glow"] },
  { id: "rebalance", label: "Rebalance & detox", hint: "Heavy, sluggish, travel-worn", picks: ["ayurvedic-abhyanga-kansa", "warm-herbal-potli", "balinese-heritage-massage"] },
  { id: "together", label: "Share it with someone", hint: "Anniversary, birthday, date", picks: ["private-couple-sanctuary"] },
];
const PRESSURES = [
  { label: "Feather light", value: 1 },
  { label: "Medium, flowing", value: 3 },
  { label: "Firm & deep", value: 5 },
];

export default function RitualFinder() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<(typeof NEEDS)[number] | null>(null);
  const [pressure, setPressure] = useState<number | null>(null);
  const [duration, setDuration] = useState<Duration>(90);

  const result = (() => {
    if (!need || pressure === null) return null;
    const pool = TREATMENTS.filter((t) => need.picks.includes(t.slug));
    return [...pool].sort((a, b) => Math.abs(a.pressure - pressure) - Math.abs(b.pressure - pressure))[0];
  })();

  const reset = () => { setStep(0); setNeed(null); setPressure(null); };

  return (
    <div className="grid overflow-hidden border border-ivory/15 bg-emeraldDeep text-ivory lg:grid-cols-2">
      <div className="relative min-h-[300px] lg:min-h-[560px]">
        <Image
          key={result?.slug ?? "default"}
          src={result?.detailImage ?? "/images/suite-portrait.jpg"}
          alt={result?.name ?? "A quiet treatment suite"}
          fill
          sizes="(max-width:1024px) 100vw, 50vw"
          className="animate-fadeIn object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emeraldInk/70 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-[3px] flex-1 transition-colors duration-500 ${i <= step ? "bg-gold" : "bg-ivory/25"}`} />
          ))}
        </div>
      </div>

      <div className="flex flex-col p-7 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between">
          <p className="eyebrow">Ritual finder · {Math.min(step + 1, 3)}/3</p>
          {step > 0 && (
            <button type="button" onClick={() => setStep((s) => (s === 3 ? 0 : s - 1))} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/60 hover:text-ivory">
              <ArrowLeft /> {step === 3 ? "Start over" : "Back"}
            </button>
          )}
        </div>

        <div key={step} className="mt-6 flex-1 animate-fadeIn">
          {step === 0 && (
            <>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">What does your body need today?</h3>
              <div className="mt-8 grid gap-2">
                {NEEDS.map((n) => (
                  <button key={n.id} type="button" onClick={() => { setNeed(n); setStep(1); }}
                    className="group flex items-center justify-between border border-ivory/15 px-5 py-4 text-left transition-all hover:border-gold hover:bg-ivory/5">
                    <span>
                      <span className="block font-serif text-xl">{n.label}</span>
                      <span className="text-xs text-ivory/55">{n.hint}</span>
                    </span>
                    <ArrowRight className="text-gold transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">How do you like your pressure?</h3>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {PRESSURES.map((p) => (
                  <button key={p.label} type="button" onClick={() => { setPressure(p.value); setStep(2); }}
                    className="group border border-ivory/15 p-5 text-left transition-all hover:border-gold hover:bg-ivory/5">
                    <span className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((d) => (
                        <span key={d} className={`h-6 w-1.5 transition-colors ${d <= p.value ? "bg-gold" : "bg-ivory/20"}`} />
                      ))}
                    </span>
                    <span className="mt-4 block font-serif text-xl">{p.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">How much time can you give yourself?</h3>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {([60, 90, 120] as const).map((d) => (
                  <button key={d} type="button" onClick={() => { setDuration(d); setStep(3); }}
                    className="border border-ivory/15 py-8 text-center transition-all hover:border-gold hover:bg-ivory/5">
                    <span className="block font-serif text-5xl">{d}</span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-ivory/60">minutes</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && result && (
            <>
              <p className="text-xs uppercase tracking-[0.24em] text-ivory/60">We&apos;d suggest</p>
              <h3 className="mt-2 font-serif text-5xl leading-[1.05] text-goldSoft sm:text-6xl">{result.name}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">{result.description}</p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-serif text-4xl">{inr(result.prices[duration])}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ivory/60">{duration} min</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(`Hi Aaranya, the ritual finder suggested ${result.name} (${duration} min) for me. Could you share available slots?`)}
                  target="_blank" rel="noopener noreferrer" className="btn-wa"
                >
                  <WhatsAppIcon /> Book this
                </a>
                <Link href={`/treatments/${result.slug}`} className="btn-ghost-light">Details</Link>
                <button type="button" onClick={reset} className="btn text-ivory/70 hover:text-ivory">Retake</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
