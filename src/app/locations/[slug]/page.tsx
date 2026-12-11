import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCATIONS, TREATMENTS, waLink } from "@/data/spaData";
import PageHeader from "@/components/PageHeader";
import OpenStatus from "@/components/OpenStatus";
import TreatmentCard from "@/components/TreatmentCard";
import SectionHead from "@/components/SectionHead";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) return {};
  return {
    title: `Luxury Spa in ${l.area}, Mumbai`,
    description: `Aaranya ${l.area}: ${l.suites}. ${l.highlights.join(", ")}. ${l.hours}. Call ${l.phoneDisplay} or WhatsApp to book.`,
    alternates: { canonical: `/locations/${l.slug}` },
    openGraph: { images: [l.image] },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) notFound();
  const others = LOCATIONS.filter((x) => x.slug !== l.slug);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.address)}`;

  return (
    <>
      <PageHeader eyebrow={l.neighborhood} title={`Aaranya`} italic={l.area} intro={`${l.suites}. ${l.landmark}.`} image={l.image} crumbs={[{ label: "Locations", href: "/locations" }, { label: l.area }]}>
        <div className="flex flex-wrap items-center gap-3">
          <a href={waLink(`Hi Aaranya ${l.area}, I'd like to book an appointment.`, l.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon /> WhatsApp {l.area}</a>
          <a href={l.phoneHref} className="btn-ghost-light"><PhoneIcon /> {l.phoneDisplay}</a>
          <span className="ml-1"><OpenStatus opens={l.opens} closes={l.closes} light /></span>
        </div>
      </PageHeader>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Visit</p>
            <dl className="mt-6 divide-y divide-mist border-y border-mist">
              {[
                { i: <PinIcon />, k: "Address", v: l.address },
                { i: <ClockIcon />, k: "Hours", v: l.hours },
                { i: <PhoneIcon />, k: "Phone", v: l.phoneDisplay },
                { i: <span className="text-sm">P</span>, k: "Parking", v: l.parking },
              ].map((r) => (
                <div key={r.k} className="flex gap-5 py-5">
                  <span className="mt-0.5 text-gold">{r.i}</span>
                  <div><dt className="text-[10px] uppercase tracking-[0.24em] text-slateMuted">{r.k}</dt><dd className="mt-1 text-ink">{r.v}</dd></div>
                </div>
              ))}
            </dl>
            <p className="eyebrow mt-10">Highlights</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {l.highlights.map((h) => <li key={h} className="border border-mist bg-sage p-4 font-serif text-lg text-emeraldDeep">{h}</li>)}
            </ul>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-dark mt-8">Get directions <ArrowRight /></a>
          </Reveal>
          <Reveal delay={150} className="relative min-h-[420px] overflow-hidden bg-sage">
            <iframe title={`Map of ${l.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(l.address)}&output=embed`} className="absolute inset-0 h-full w-full grayscale-[50%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <section className="bg-sage py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow={`Popular at ${l.area}`} title="Guest" italic="favourites." action={<Link href="/treatments" className="btn-ghost-dark">Full menu <ArrowRight /></Link>} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.filter((t) => t.badge).slice(0, 3).map((t, i) => <TreatmentCard key={t.slug} t={t} index={i} />)}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="A look inside" title="The" italic="atmosphere." />
          <GalleryGrid limit={6} showFilters={false} />
        </div>
      </section>

      <section className="border-t border-mist py-16">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/locations/${o.slug}`} className="group flex items-center justify-between border border-mist p-6 transition-colors hover:bg-emeraldDeep hover:text-ivory">
              <span><span className="text-[10px] uppercase tracking-[0.24em] text-gold">Also nearby</span><span className="mt-1 block font-serif text-3xl">Aaranya {o.area}</span></span>
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand message={`Hi Aaranya ${l.area}, I'd like to book an appointment.`} />
    </>
  );
}
