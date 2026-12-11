"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, waLink } from "@/data/spaData";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { openPlanner } from "./VisitPlanner";

const NAV = [
  { label: "Treatments", href: "/treatments" },
  { label: "Packages", href: "/packages" },
  { label: "Locations", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? y / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const solid = scrolled || menu;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? "bg-ivory/95 shadow-[0_1px_0_#D9E2DD] backdrop-blur-md" : "bg-transparent"
        } ${menu ? "!bg-emeraldInk !shadow-none" : ""}`}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${solid ? "py-3" : "py-5"}`}>
          <Link href="/" className="group flex flex-col leading-none" aria-label="Aaranya Sanctuary home">
            <span className={`font-serif text-[26px] font-semibold tracking-[0.12em] transition-colors ${solid && !menu ? "text-emeraldDeep" : "text-ivory"}`}>
              AARANYA
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">Sanctuary · Mumbai</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`link-underline text-[13px] tracking-wide transition-colors ${
                  solid ? "text-ink hover:text-emeraldDeep" : "text-ivory/90 hover:text-ivory"
                } ${isActive(n.href) ? "after:!scale-x-100 font-medium" : ""}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneHref}
              aria-label="Call Aaranya"
              className={`hidden h-10 w-10 items-center justify-center border transition-colors sm:flex ${
                solid && !menu ? "border-mist text-emeraldDeep hover:bg-emeraldDeep hover:text-ivory" : "border-ivory/30 text-ivory hover:bg-ivory hover:text-emeraldDeep"
              }`}
            >
              <PhoneIcon />
            </a>
            <a
              href={waLink("Hi Aaranya, I'd like to book a spa appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Aaranya"
              className={`hidden h-10 w-10 items-center justify-center border transition-colors sm:flex ${
                solid && !menu ? "border-mist text-[#1F7A55] hover:bg-[#1F7A55] hover:text-ivory" : "border-ivory/30 text-ivory hover:bg-ivory hover:text-[#1F7A55]"
              }`}
            >
              <WhatsAppIcon />
            </a>
            <button type="button" onClick={() => openPlanner()} className="btn-gold hidden !px-5 !py-3 md:inline-flex">
              Book now
            </button>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label="Menu"
              aria-expanded={menu}
              className={`relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden ${solid && !menu ? "text-emeraldDeep" : "text-ivory"}`}
            >
              <span className={`h-px w-6 bg-current transition-transform duration-300 ${menu ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-6 bg-current transition-transform duration-300 ${menu ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-[2px] bg-gold transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-emeraldInk transition-all duration-500 lg:hidden ${menu ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav className="container-x flex h-full flex-col justify-center gap-1 pt-16">
          {[{ label: "Home", href: "/" }, ...NAV, { label: "FAQ", href: "/faq" }].map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              style={{ transitionDelay: menu ? `${80 + i * 50}ms` : "0ms" }}
              className={`font-serif text-5xl text-ivory transition-all duration-500 hover:text-gold sm:text-6xl ${
                menu ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              } ${pathname === n.href ? "italic text-gold" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <div className={`mt-10 flex flex-wrap gap-3 transition-all delay-500 duration-500 ${menu ? "opacity-100" : "opacity-0"}`}>
            <a href={SITE.phoneHref} className="btn-ghost-light"><PhoneIcon /> {SITE.phoneDisplay}</a>
            <button type="button" onClick={() => { setMenu(false); openPlanner(); }} className="btn-gold">Book now</button>
          </div>
        </nav>
      </div>
    </>
  );
}
