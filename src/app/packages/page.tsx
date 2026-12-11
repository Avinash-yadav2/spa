import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import PackagesGrid from "@/components/PackagesGrid";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { waLink } from "@/data/spaData";

export const metadata: Metadata = {
  title: "Spa Packages, Couple Retreats & Gift Vouchers",
  description: "Half-day spa retreats, couple suite packages, memberships and gift vouchers at Aaranya Sanctuary, Mumbai.",
  alternates: { canonical: "/packages" },
};

const VOUCHERS = [
  { amount: "₹5,000", note: "A 60-min massage of their choice" },
  { amount: "₹10,000", note: "A couple ritual or half-day reset" },
  { amount: "Custom", note: "Any treatment, any amount" },
];

export default function PackagesPage() {
  return (
    <>
      <PageHeader eyebrow="Retreats · couples · memberships" title="Stay a little" italic="longer." intro="Curated combinations for a half-day escape, a celebration for two, or a monthly habit." image="/images/couple-suite.jpg" crumbs={[{ label: "Packages" }]} />
      <section className="py-20 md:py-28"><div className="container-x"><PackagesGrid /></div></section>

      <section id="gift-vouchers" className="scroll-mt-24 bg-emeraldInk py-24 text-ivory md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead light eyebrow="Gift vouchers" title="Give someone" italic="an afternoon off." text="Digital vouchers arrive on WhatsApp within the hour; boxed vouchers can be collected at any sanctuary. Valid 12 months at all three locations." />
            <div className="grid gap-3 sm:grid-cols-3">
              {VOUCHERS.map((v, i) => (
                <Reveal key={v.amount} delay={i * 100}>
                  <a
                    href={waLink(`Hi Aaranya, I'd like to buy a ${v.amount} gift voucher.`)}
                    target="_blank" rel="noopener noreferrer"
                    className="group block h-full border border-ivory/15 p-6 transition-all hover:-translate-y-1 hover:border-gold"
                  >
                    <p className="font-serif text-4xl text-goldSoft">{v.amount}</p>
                    <p className="mt-3 text-sm text-ivory/70">{v.note}</p>
                    <p className="mt-6 text-[10px] uppercase tracking-[0.24em] text-ivory/50 group-hover:text-gold">Gift via WhatsApp →</p>
                  </a>
                </Reveal>
              ))}
            </div>
            <WhatsAppButton className="mt-8" label="Ask about vouchers" message="Hi Aaranya, I'd like to buy a spa gift voucher." />
          </div>
          <Reveal variant="img" className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/spa-apothecary.jpg" alt="Brass bowl, oils and towels — the Aaranya welcome tray" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <CtaBand title="Planning a celebration?" italic="We'll tailor it." message="Hi Aaranya, I'd like help planning a spa package." />
    </>
  );
}
