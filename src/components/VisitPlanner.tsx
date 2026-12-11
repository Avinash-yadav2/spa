"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LOCATIONS, PACKAGES, TREATMENTS, inr, waLink, type Duration } from "@/data/spaData";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "./ui/Icons";

export type PlanPreset = { treatment?: string; location?: string; duration?: Duration };

export function openPlanner(preset: PlanPreset = {}) {
  window.dispatchEvent(new CustomEvent<PlanPreset>("aaranya:plan", { detail: preset }));
}

const DAYS = ["Today", "Tomorrow", "This weekend", "I'm flexible"];
const TIMES = ["Morning (10–1)", "Afternoon (1–5)", "Evening (5–10)"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3.5 py-2 text-xs transition-all duration-200 ${
        active
          ? "border-emeraldDeep bg-emeraldDeep text-ivory shadow-[0_6px_18px_-8px_rgba(20,61,52,.6)]"
          : "border-mist bg-ivory text-ink hover:border-emeraldDeep/50"
      }`}
    >
      {children}
    </button>
  );
}

export default function VisitPlanner() {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState(LOCATIONS[0].slug);
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [duration, setDuration] = useState<Duration>(60);
  const [day, setDay] = useState(DAYS[0]);
  const [time, setTime] = useState(TIMES[2]);
  const [guests, setGuests] = useState(1);

  const onOpen = useCallback((e: Event) => {
    const d = (e as CustomEvent<PlanPreset>).detail ?? {};
    if (d.treatment) setTreatment(d.treatment);
    if (d.location) setLocation(d.location);
    if (d.duration) setDuration(d.duration);
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener("aaranya:plan", onOpen);
    return () => window.removeEventListener("aaranya:plan", onOpen);
  }, [onOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const loc = LOCATIONS.find((l) => l.slug === location) ?? LOCATIONS[0];
  const t = TREATMENTS.find((x) => x.name === treatment);
  const pkg = PACKAGES.find((p) => p.title === treatment);
  const isCouple = t?.category === "Couple Rituals" || pkg?.slug === "evening-sanctuary-for-two";
  const price = t ? t.prices[duration] * (isCouple ? 1 : guests) : pkg?.price;

  const message = useMemo(
    () =>
      [
        `Hi Aaranya ${loc.area}, I'd like to book:`,
        ``,
        `• ${treatment}${t ? ` — ${duration} min` : ""}`,
        `• Guests: ${isCouple ? "2 (couple)" : guests}`,
        `• When: ${day}, ${time}`,
        ``,
        `Please share available slots. Thank you!`,
      ].join("\n"),
    [loc.area, treatment, t, duration, isCouple, guests, day, time]
  );

  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-[70] transition-[visibility] duration-500 ${open ? "visible" : "pointer-events-none invisible"}`}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-emeraldInk/60 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Plan your visit"
        className={`absolute bottom-0 right-0 flex max-h-[92vh] w-full flex-col bg-ivory transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:top-0 sm:max-h-none sm:max-w-[480px] ${
          open ? "translate-y-0 sm:translate-x-0" : "translate-y-full sm:translate-y-0 sm:translate-x-full"
        }`}
      >
        <header className="flex items-start justify-between border-b border-mist px-6 py-5">
          <div>
            <p className="eyebrow">No forms · reply in minutes</p>
            <h2 className="mt-1 font-serif text-3xl text-emeraldDeep">Plan your visit</h2>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="-mr-2 p-2 text-ink hover:rotate-90 transition-transform">
            <CloseIcon />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <Group label="Sanctuary">
            {LOCATIONS.map((l) => (
              <Chip key={l.slug} active={location === l.slug} onClick={() => setLocation(l.slug)}>{l.area}</Chip>
            ))}
          </Group>

          <Group label="Treatment">
            {TREATMENTS.map((x) => (
              <Chip key={x.slug} active={treatment === x.name} onClick={() => setTreatment(x.name)}>{x.name}</Chip>
            ))}
            {PACKAGES.map((p) => (
              <Chip key={p.slug} active={treatment === p.title} onClick={() => setTreatment(p.title)}>{p.title}</Chip>
            ))}
          </Group>

          {t && (
            <Group label="Duration">
              {([60, 90, 120] as const).map((d) => (
                <Chip key={d} active={duration === d} onClick={() => setDuration(d)}>{d} min</Chip>
              ))}
            </Group>
          )}

          {!isCouple && (
            <Group label="Guests">
              {[1, 2, 3].map((g) => (
                <Chip key={g} active={guests === g} onClick={() => setGuests(g)}>{g === 3 ? "3+" : g}</Chip>
              ))}
            </Group>
          )}

          <Group label="Day">
            {DAYS.map((d) => <Chip key={d} active={day === d} onClick={() => setDay(d)}>{d}</Chip>)}
          </Group>

          <Group label="Time">
            {TIMES.map((d) => <Chip key={d} active={time === d} onClick={() => setTime(d)}>{d}</Chip>)}
          </Group>

          <div className="border border-mist bg-sage p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slateMuted">Your message preview</p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">{message}</pre>
          </div>
        </div>

        <footer className="border-t border-mist bg-ivory px-6 py-5">
          {price && (
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-slateMuted">Estimated</span>
              <span className="font-serif text-3xl text-emeraldDeep">{inr(price)}</span>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <a href={waLink(message, loc.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon /> Send
            </a>
            <a href={loc.phoneHref} className="btn-dark">
              <PhoneIcon /> Call {loc.area.split(" ")[0]}
            </a>
          </div>
          <p className="mt-3 text-center text-[11px] text-slateMuted">Pay after your treatment · UPI, cards & cash</p>
        </footer>
      </aside>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-slateMuted">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
