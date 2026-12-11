import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import SectionHead from "@/components/SectionHead";
import Journey from "@/components/Journey";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";

export const metadata: Metadata = {
  title: "About — Our Philosophy, Therapists & Standards",
  description: "The story behind Aaranya Sanctuary: certified therapists, small-batch Ayurvedic oils, hospital-grade hygiene and quiet-luxury design in Mumbai.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  { t: "Certified hands", d: "Every therapist is accredited and completes 300+ hours of in-house training in anatomy, pressure and hygiene before their first guest.", img: "/images/massage-hands.jpg" },
  { t: "Honest botanicals", d: "Cold-pressed oils blended in small batches. Fragrance-free facial actives. No hard product selling — ever.", img: "/images/gua-sha-detail.jpg" },
  { t: "Real privacy", d: "Every suite has its own steam and rain shower. Linen laundered at hospital-grade temperatures; 20-minute room reset between guests.", img: "/images/suite-portrait.jpg" },
  { t: "Unhurried time", d: "Your session time is your table time. Consultation, steam and lounge are on us, so nobody watches the clock.", img: "/images/pool-blossoms.jpg" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="A forest" italic="in the city." intro="Aaranya means forest in Sanskrit. We opened on Pali Hill in 2016 with one idea: Mumbai deserves a spa that is genuinely quiet." image="/images/treatment-suite.jpg" crumbs={[{ label: "About" }]} />

      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="img" className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/ayurveda-therapy.jpg" alt="Ayurvedic therapist at work" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <div>
            <Reveal><p className="eyebrow">Philosophy</p></Reveal>
            <Reveal delay={100}><h2 className="h-display mt-5 text-[clamp(2.4rem,5vw,4.5rem)] text-emeraldDeep">No music cranked up. <span className="italic text-gold">No upselling.</span> Just care.</h2></Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-lg leading-relaxed text-slateMuted">We design every sanctuary around the senses — limewash walls that soften sound, teak screens that filter daylight, travertine that stays cool in May. Our therapists blend classical Kerala Ayurveda with modern bodywork, and they are trained to listen first.</p>
            </Reveal>
            <Reveal delay={300}>
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-mist pt-10">
                {[{ n: 42, l: "Therapists" }, { n: 21, l: "Private suites" }, { n: 10, l: "Years in Mumbai" }].map((x) => (
                  <div key={x.l}><dt className="font-serif text-5xl text-emeraldDeep"><Counter to={x.n} /></dt><dd className="mt-1 text-xs uppercase tracking-[0.18em] text-slateMuted">{x.l}</dd></div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sage py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Our standards" title="Four things we" italic="never compromise." />
          <div className="grid gap-px bg-mist md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.t} delay={i * 80} className="group grid bg-ivory sm:grid-cols-[180px_1fr]">
                <div className="relative aspect-square overflow-hidden sm:aspect-auto">
                  <Image src={p.img} alt="" fill sizes="180px" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
                <div className="p-7">
                  <span className="font-serif text-gold">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-3xl text-emeraldDeep">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Your visit" title="What to" italic="expect." />
          <Journey />
        </div>
      </section>

      <section className="bg-sage py-24 md:py-32"><div className="container-x"><Testimonials /></div></section>
      <CtaBand />
    </>
  );
}
