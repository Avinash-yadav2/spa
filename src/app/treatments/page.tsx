import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TreatmentMenu from "@/components/TreatmentMenu";
import RitualFinder from "@/components/RitualFinder";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";
import PlanButton from "@/components/PlanButton";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Spa Menu — Massages, Ayurveda & Facials",
  description: "Full spa menu with prices: Deep Tissue, Swedish, Balinese, Ayurvedic Abhyanga, Herbal Potli, Gua Sha facials and private couple rituals in Mumbai.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The spa menu"
        title="Therapies"
        italic="& rituals."
        intro="Eight treatments, three session lengths, one promise: nobody rushes you. Filter by what you need and book in a single message."
        image="/images/massage-portrait.jpg"
        crumbs={[{ label: "Treatments" }]}
      >
        <PlanButton />
      </PageHeader>
      <section className="py-20 md:py-28">
        <div className="container-x"><TreatmentMenu /></div>
      </section>
      <section className="bg-emeraldInk py-24">
        <div className="container-x">
          <SectionHead light eyebrow="Still deciding?" title="Let us" italic="suggest one." />
          <Reveal><RitualFinder /></Reveal>
        </div>
      </section>
      <CtaBand title="Know what you want?" italic="Tell us on WhatsApp." />
    </>
  );
}
