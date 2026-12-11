import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LOCATIONS, waLink } from "@/data/spaData";
import PageHeader from "@/components/PageHeader";
import LocationsExplorer from "@/components/LocationsExplorer";
import OpenStatus from "@/components/OpenStatus";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Spa Locations — Bandra West, Juhu & Lower Parel",
  description: "Visit Aaranya Sanctuary in Bandra West (Pali Hill), Juhu and Lower Parel. Hours, directions, parking and direct call / WhatsApp for each spa.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHeader eyebrow="Three Mumbai sanctuaries" title="Find us" italic="close by." intro="Each sanctuary has its own character — and its own direct line. Call or message the one nearest you." image="/images/pool-corridor.jpg" crumbs={[{ label: "Locations" }]} />
      <section className="py-20 md:py-28"><div className="container-x"><LocationsExplorer /></div></section>
      <section className="bg-sage py-20 md:py-28">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <Reveal key={l.slug} delay={i * 120}>
              <article className="group flex h-full flex-col bg-ivory">
                <Link href={`/locations/${l.slug}`} className="relative block aspect-[4/3] overflow-hidden">
                  <Image src={l.image} alt={l.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <OpenStatus opens={l.opens} closes={l.closes} />
                  <h2 className="mt-3 font-serif text-4xl text-emeraldDeep">{l.area}</h2>
                  <p className="mt-2 text-sm text-slateMuted">{l.address}</p>
                  <div className="mt-auto flex gap-2 pt-6">
                    <a href={l.phoneHref} className="btn-dark flex-1 !px-3"><PhoneIcon /> Call</a>
                    <a href={waLink(`Hi Aaranya ${l.area}, I'd like to book an appointment.`, l.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa flex-1 !px-3"><WhatsAppIcon /> Chat</a>
                  </div>
                  <Link href={`/locations/${l.slug}`} className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emeraldDeep hover:text-gold">Explore {l.area} <ArrowRight /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
