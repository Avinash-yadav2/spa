import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "FAQ — Booking, Hygiene, Payments & Gift Vouchers",
  description: "Answers about booking by call or WhatsApp, therapist certification, hygiene, couple suites, gift vouchers and payments at Aaranya Sanctuary Mumbai.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="Good to know" title="Questions," italic="answered." image="/images/botanical-facial.jpg" crumbs={[{ label: "FAQ" }]} />
      <section className="py-20 md:py-28"><div className="container-x max-w-5xl"><Faq /></div></section>
      <CtaBand title="Still curious?" italic="Ask us directly." message="Hi Aaranya, I have a question." />
    </>
  );
}
