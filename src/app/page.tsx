import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import TreatmentMenu from "@/components/TreatmentMenu";
import RitualFinder from "@/components/RitualFinder";
import Journey from "@/components/Journey";
import PackagesGrid from "@/components/PackagesGrid";
import GalleryGrid from "@/components/GalleryGrid";
import LocationsExplorer from "@/components/LocationsExplorer";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { ArrowRight } from "@/components/ui/Icons";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* Philosophy */}
      <section className="py-24 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal><p className="eyebrow">The Aaranya way</p></Reveal>
            <Reveal delay={100}>
              <h2 className="h-display mt-5 text-[clamp(2.6rem,6vw,5.25rem)] text-emeraldDeep">
                Less noise.<br /><span className="italic text-gold">More stillness.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-slateMuted">
                Aaranya means <em className="text-emeraldDeep">forest</em> in Sanskrit. We built three quiet sanctuaries in the middle of Mumbai — travertine, teak, daylight and warm oils — where certified therapists take their time and your phone stays in a locker.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-mist pt-10">
                {[
                  { n: 15000, s: "+", l: "Mumbai guests welcomed" },
                  { n: 4.9, d: 1, s: "★", l: "Average guest rating" },
                  { n: 300, s: "+ hrs", l: "Training per therapist" },
                  { n: 3, s: "", l: "Sanctuaries across the city" },
                ].map((x) => (
                  <div key={x.l}>
                    <dt className="font-serif text-5xl text-emeraldDeep sm:text-6xl"><Counter to={x.n} decimals={x.d} suffix={x.s} /></dt>
                    <dd className="mt-2 text-xs uppercase tracking-[0.18em] text-slateMuted">{x.l}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={400}>
              <Link href="/about" className="btn mt-10 !px-0 text-emeraldDeep hover:text-gold">Our story <ArrowRight /></Link>
            </Reveal>
          </div>
          <div className="relative grid grid-cols-5 gap-4">
            <Reveal variant="img" className="relative col-span-3 aspect-[3/4] overflow-hidden">
              <Image src="/images/ayurveda-touch.jpg" alt="Therapist performing Ayurvedic head massage" fill sizes="(max-width:1024px) 60vw, 30vw" className="object-cover" />
            </Reveal>
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <Reveal variant="img" delay={150} className="relative aspect-[3/4] overflow-hidden">
                <Image src="/images/kansa-detail.jpg" alt="Bronze Kansa wand and warm oil" fill sizes="20vw" className="object-cover" />
              </Reveal>
              <Reveal variant="img" delay={300} className="relative aspect-square overflow-hidden">
                <Image src="/images/pool-blossoms.jpg" alt="Frangipani floating in the pool" fill sizes="20vw" className="object-cover" />
              </Reveal>
            </div>
            <div className="absolute -bottom-6 -left-4 hidden bg-emeraldDeep px-6 py-5 text-ivory sm:block">
              <p className="font-serif text-3xl italic">Est. 2016</p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-goldSoft">Pali Hill, Bandra</p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="bg-sage py-24 md:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="The spa menu"
            title="Therapies &"
            italic="rituals"
            text="Switch the session length to see prices update. Tap any card for the full ritual, or book it straight on WhatsApp."
            action={<Link href="/treatments" className="btn-ghost-dark">Full menu <ArrowRight /></Link>}
          />
          <TreatmentMenu limit={6} />
        </div>
      </section>

      {/* Ritual finder */}
      <section className="bg-emeraldInk py-24 md:py-32">
        <div className="container-x">
          <SectionHead light eyebrow="Not sure what to book?" title="Find your" italic="ritual in 3 taps." />
          <Reveal><RitualFinder /></Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Your visit" title="From message" italic="to stillness." />
          <Journey />
        </div>
      </section>

      {/* Packages */}
      <section className="bg-sage py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Retreats & memberships" title="Stay a little" italic="longer." action={<Link href="/packages" className="btn-ghost-dark">All packages <ArrowRight /></Link>} />
          <PackagesGrid />
        </div>
      </section>

      {/* Gallery preview */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Inside the sanctuary" title="Step" italic="inside." text="Tap any photo to open the gallery viewer — swipe or use your arrow keys." />
          <GalleryGrid limit={9} showFilters={false} />
        </div>
      </section>

      <Marquee dark />

      {/* Locations */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Three Mumbai sanctuaries" title="Find us" italic="close by." />
          <LocationsExplorer />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sage py-24 md:py-32">
        <div className="container-x">
          <Reveal><p className="eyebrow mb-16">Guest words · 4.9★ average</p></Reveal>
          <Testimonials />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start"><SectionHead eyebrow="Good to know" title="Questions," italic="answered." action={null} /></div>
          <div>
            <Faq limit={5} />
            <Link href="/faq" className="btn mt-6 !px-0 text-emeraldDeep hover:text-gold">All questions <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
