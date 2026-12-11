"use client";

import { useState } from "react";
import { FAQS } from "@/data/spaData";
import { PlusIcon } from "./ui/Icons";

export default function Faq({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<string | null>(FAQS[0].id);
  return (
    <div className="border-t border-mist">
      {FAQS.slice(0, limit).map((f, i) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className="border-b border-mist">
            <button type="button" onClick={() => setOpen(isOpen ? null : f.id)} aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left">
              <span className="flex gap-5">
                <span className="mt-1 font-serif text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-serif text-2xl transition-colors sm:text-[28px] ${isOpen ? "text-emeraldDeep" : "text-ink group-hover:text-emeraldDeep"}`}>{f.question}</span>
              </span>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-gold bg-gold text-ivory" : "border-mist text-emeraldDeep"}`}>
                <PlusIcon />
              </span>
            </button>
            <div className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pl-10 text-[15px] leading-relaxed text-slateMuted">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
