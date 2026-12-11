import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Gallery — Inside Our Mumbai Spa",
  description: "Photos of massage, Ayurveda and facial treatments, couple suites, pools and interiors at Aaranya Sanctuary, Mumbai.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Architecture & atmosphere" title="Step" italic="inside." intro="Treatments, rituals and rooms across our three sanctuaries. Filter by what you'd like to see, then tap to open the viewer." image="/images/hero-sanctuary.jpg" crumbs={[{ label: "Gallery" }]} />
      <section className="py-20 md:py-28"><div className="container-x"><GalleryGrid /></div></section>
      <CtaBand title="Like what you see?" italic="Come and feel it." />
    </>
  );
}
