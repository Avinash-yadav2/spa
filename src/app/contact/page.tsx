import type { Metadata } from "next";
import { LOCATIONS, SITE, waLink } from "@/data/spaData";
import PageHeader from "@/components/PageHeader";
import OpenStatus from "@/components/OpenStatus";
import PlanButton from "@/components/PlanButton";
import Faq from "@/components/Faq";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact & Book — Call or WhatsApp",
  description: "Book Aaranya Sanctuary by phone or WhatsApp. Direct numbers for Bandra West, Juhu and Lower Parel. No forms, no advance payment.",
  alternates: { canonical: "/contact" },
};

const QUICK = [
  "Hi Aaranya, do you have a slot today?",
  "Hi Aaranya, I'd like to book a couple suite this weekend.",
  "Hi Aaranya, I'd like to buy a gift voucher.",
  "Hi Aaranya, I have a question about a treatment.",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="No forms · reply in minutes" title="Call us." italic="Or just say hi." intro="Pick the sanctuary closest to you and reach the desk directly. We confirm most bookings within five minutes during opening hours." image="/images/spa-apothecary.jpg" crumbs={[{ label: "Contact" }]}>
        <div className="flex flex-wrap gap-3">
          <a href={waLink("Hi Aaranya, I'd like to book a spa appointment.")} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon /> WhatsApp concierge</a>
          <a href={SITE.phoneHref} className="btn-ghost-light"><PhoneIcon /> {SITE.phoneDisplay}</a>
        </div>
      </PageHeader>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <Reveal key={l.slug} delay={i * 100}>
              <article className="flex h-full flex-col border border-mist p-8 transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(20,61,52,.3)]">
                <OpenStatus opens={l.opens} closes={l.closes} />
                <h2 className="mt-4 font-serif text-4xl text-emeraldDeep">{l.area}</h2>
                <p className="mt-3 flex gap-2 text-sm text-slateMuted"><PinIcon className="mt-0.5 shrink-0 text-gold" />{l.address}</p>
                <a href={l.phoneHref} className="mt-6 font-serif text-3xl text-ink transition-colors hover:text-gold">{l.phoneDisplay}</a>
                <p className="text-xs text-slateMuted">{l.hours}</p>
                <div className="mt-auto grid grid-cols-2 gap-2 pt-8">
                  <a href={l.phoneHref} className="btn-dark !px-3"><PhoneIcon /> Call</a>
                  <a href={waLink(`Hi Aaranya ${l.area}, I'd like to book an appointment.`, l.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa !px-3"><WhatsAppIcon /> WhatsApp</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-emeraldInk py-20 text-ivory md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead light eyebrow="Quick messages" title="One tap," italic="message ready." text="Tap a message to open WhatsApp with it already written. Or build a detailed request with the visit planner." />
          <div className="flex flex-col gap-3">
            {QUICK.map((q, i) => (
              <Reveal key={q} delay={i * 80}>
                <a href={waLink(q)} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border border-ivory/15 px-6 py-5 transition-all hover:border-[#1F7A55] hover:bg-[#1F7A55]">
                  <span className="font-serif text-xl">“{q.replace("Hi Aaranya, ", "")}”</span>
                  <WhatsAppIcon width={20} height={20} className="shrink-0 text-goldSoft group-hover:text-ivory" />
                </a>
              </Reveal>
            ))}
            <PlanButton className="btn-gold mt-3">Open visit planner</PlanButton>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start"><SectionHead eyebrow="Before you call" title="Common" italic="questions." /></div>
          <Faq />
        </div>
      </section>
    </>
  );
}
