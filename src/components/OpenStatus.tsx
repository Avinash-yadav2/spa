"use client";

import { useEffect, useState } from "react";

function istMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}
const toMin = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const fmt = (s: string) => { const [h, m] = s.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${ap}`; };

export default function OpenStatus({ opens, closes, light = false }: { opens: string; closes: string; light?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(istMinutes());
    const id = setInterval(() => setNow(istMinutes()), 60000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return <span className="inline-block h-5 w-32" />;

  const o = toMin(opens), c = toMin(closes);
  const open = now >= o && now < c;
  const closingSoon = open && c - now <= 60;
  const label = open ? (closingSoon ? `Closing soon · until ${fmt(closes)}` : `Open now · until ${fmt(closes)}`) : `Closed · opens ${fmt(opens)}`;

  return (
    <span className={`inline-flex items-center gap-2 text-xs font-medium ${light ? "text-ivory" : "text-ink"}`}>
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={`relative h-2 w-2 rounded-full ${open ? (closingSoon ? "bg-amber-500" : "bg-emerald-500") : "bg-rose-400"}`} />
      </span>
      {label}
    </span>
  );
}
