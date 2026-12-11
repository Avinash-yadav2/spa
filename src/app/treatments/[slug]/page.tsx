import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, TREATMENTS } from "@/data/spaData";
import PageHeader from "@/components/PageHeader";
import TreatmentBooking from "@/components/TreatmentBooking";
import TreatmentCard from "@/components/TreatmentCard";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = TREATMENTS.find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: `${t.name} in Mumbai`,
    description: `${t.tagline}. ${t.description} From ₹${t.prices[60].toLocaleString("en-IN")}. Book by call or WhatsApp.`,
    alternates: { canonical: `/treatments/${t.slug}` },
    openGraph: { images: [t.image] },
  };
}

const STEPS = ["Welcome tea & consultation", "Warm oil & pressure check", "Your treatment", "Ensuite steam & rest"];

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = TREATMENTS.find((x) => x.slug === slug);
  if (!t) notFound();
  const related = TREATMENTS.filter((x) => x.slug !== t.slug && x.category === t.category).concat(TREATMENTS.filter((x) => x.category !== t.category)).slice(0, 3);
  const pressureLabel = ["", "Feather light", "Gentle", "Medium", "Firm", "Deep"][t.pressure];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.name,
    description: t.longDescription,
    provider: { "@type": "DaySpa", name: SITE.name, url: SITE.url },
    areaServed: "Mumbai",
    offers: ([60, 90, 120] as const).map((d) => ({ "@type": "Offer", priceCurrency: "INR", price: t.prices[d], name: `${d} minutes` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader eyebrow={t.category} title={t.name} intro={t.tagline} image={t.image} crumbs={[{ label: "Treatments", href: "/treatments" }, { label: t.name }]} />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <p className="font-serif text-3xl leading-snug text-emeraldDeep sm:text-4xl">{t.longDescription}</p>
            </Reveal>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <Reveal>
                <p className="eyebrow">Pressure</p>
                <div className="mt-4 flex items-end gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={`w-3 ${n <= t.pressure ? "bg-gold" : "bg-mist"}`} style={{ height: `${10 + n * 6}px` }} />
                  ))}
                  <span className="ml-3 font-serif text-2xl text-emeraldDeep">{pressureLabel}</span>
                </div>
                <p className="mt-2 text-xs text-slateMuted">Always adjusted to you during the session.</p>
              </Reveal>
              <Reveal delay={100}>
                <p className="eyebrow">Ideal for</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.idealFor.map((x) => <span key={x} className="border border-mist bg-sage px-3 py-1.5 text-sm text-ink">{x}</span>)}
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-14">
              <p className="eyebrow">Benefits</p>
              <ul className="mt-5 grid gap-px bg-mist sm:grid-cols-3">
                {t.benefits.map((b, i) => (
                  <li key={b} className="bg-ivory p-5">
                    <span className="font-serif text-gold">0{i + 1}</span>
                    <p className="mt-2 font-serif text-xl text-emeraldDeep">{b}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              <Reveal variant="img" className="relative aspect-[4/5] overflow-hidden">
                <Image src={t.detailImage} alt={`${t.name} in progress`} fill sizes="(max-width:640px) 100vw, 30vw" className="object-cover" />
              </Reveal>
              <Reveal delay={150}>
                <p className="eyebrow">How it flows</p>
                <ol className="mt-5 space-y-5">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex gap-4 border-b border-mist pb-5">
                      <span className="font-serif text-3xl text-gold">{i + 1}</span>
                      <span className="pt-2 text-ink">{s}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <TreatmentBooking t={t} />
            <Link href="/locations" className="mt-4 flex items-center justify-between border border-mist px-5 py-4 text-sm text-emeraldDeep transition-colors hover:bg-sage">
              Available at all three sanctuaries <ArrowRight />
            </Link>
          </aside>
        </div>
      </section>

      <section className="bg-sage py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="You may also like" title="Pair it" italic="with…" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => <TreatmentCard key={r.slug} t={r} index={i} />)}
          </div>
        </div>
      </section>
      <CtaBand message={`Hi Aaranya, I'd like to book ${t.name}.`} />
    </>
  );
}
