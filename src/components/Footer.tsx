import Link from "next/link";
import { LOCATIONS, SITE, TREATMENTS, waLink } from "@/data/spaData";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="bg-emeraldInk pb-24 text-ivory/80 md:pb-0">
      <div className="container-x grid gap-12 border-b border-ivory/10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="font-serif text-4xl font-semibold tracking-[0.12em] text-ivory">AARANYA</Link>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.42em] text-gold">Sanctuary · Mumbai</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            Quiet-luxury massage, Ayurveda and skincare across three Mumbai sanctuaries.
          </p>
          <div className="mt-6 flex gap-2">
            <a href={SITE.phoneHref} className="flex h-11 w-11 items-center justify-center border border-ivory/20 hover:bg-ivory hover:text-emeraldDeep" aria-label="Call"><PhoneIcon /></a>
            <a href={waLink("Hi Aaranya!")} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center border border-ivory/20 hover:bg-[#1F7A55] hover:border-[#1F7A55]" aria-label="WhatsApp"><WhatsAppIcon /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center border border-ivory/20 px-4 text-[10px] uppercase tracking-[0.2em] hover:bg-ivory hover:text-emeraldDeep">Instagram</a>
          </div>
        </div>

        <FooterCol title="Treatments" className="md:col-span-3">
          {TREATMENTS.slice(0, 6).map((t) => (
            <Link key={t.slug} href={`/treatments/${t.slug}`} className="hover:text-gold">{t.name}</Link>
          ))}
        </FooterCol>

        <FooterCol title="Sanctuaries" className="md:col-span-3">
          {LOCATIONS.map((l) => (
            <div key={l.slug}>
              <Link href={`/locations/${l.slug}`} className="text-ivory hover:text-gold">{l.area}</Link>
              <a href={l.phoneHref} className="block text-xs text-ivory/50 hover:text-ivory">{l.phoneDisplay}</a>
            </div>
          ))}
        </FooterCol>

        <FooterCol title="Explore" className="md:col-span-2">
          {[["Packages", "/packages"], ["Gallery", "/gallery"], ["About", "/about"], ["FAQ", "/faq"], ["Contact", "/contact"]].map(([l, h]) => (
            <Link key={h} href={h} className="hover:text-gold">{l}</Link>
          ))}
        </FooterCol>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-ivory/40 sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>{SITE.hours} · {SITE.email}</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow mb-5">{title}</p>
      <div className="flex flex-col gap-3 text-sm">{children}</div>
    </div>
  );
}
