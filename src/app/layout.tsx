import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { FAQS, LOCATIONS, SITE, TREATMENTS } from "@/data/spaData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import VisitPlanner from "@/components/VisitPlanner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

export const viewport: Viewport = { themeColor: "#0E2B25" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Aaranya Sanctuary | Luxury Wellness & Ayurvedic Spa in Mumbai",
    template: "%s | Aaranya Sanctuary Mumbai",
  },
  description:
    "Quiet-luxury spa in Mumbai. Deep Tissue, Swedish, Balinese, Ayurvedic Abhyanga, botanical facials and private couple suites in Bandra West, Juhu & Lower Parel. Book by call or WhatsApp.",
  keywords: ["luxury spa in Mumbai", "best spa in Bandra West", "Ayurvedic spa Juhu", "couple spa Lower Parel", "deep tissue massage Mumbai", "spa gift voucher Mumbai"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: "Aaranya Sanctuary Mumbai",
    title: "Aaranya Sanctuary | Luxury Wellness & Ayurvedic Spa in Mumbai",
    description: "Quiet-luxury spa therapies, authentic Ayurveda and private couple suites across Bandra West, Juhu and Lower Parel.",
    images: [{ url: "/images/hero-banner.jpg", width: 1400, height: 787, alt: "Aromatherapy massage at Aaranya Sanctuary Mumbai" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/hero-banner.jpg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const spaSchema = LOCATIONS.map((l) => ({
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "@id": `${SITE.url}/locations/${l.slug}#spa`,
    name: l.name,
    url: `${SITE.url}/locations/${l.slug}`,
    image: `${SITE.url}${l.image}`,
    telephone: l.phoneDisplay,
    priceRange: "₹₹₹",
    address: { "@type": "PostalAddress", streetAddress: l.address, addressLocality: "Mumbai", addressRegion: "MH", addressCountry: "IN" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: l.opens, closes: l.closes }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Spa treatments",
      itemListElement: TREATMENTS.map((t) => ({ "@type": "Offer", priceCurrency: "INR", price: t.prices[60], itemOffered: { "@type": "Service", name: t.name, url: `${SITE.url}/treatments/${t.slug}` } })),
    },
  }));
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-ivory font-sans text-ink antialiased selection:bg-emeraldDeep selection:text-ivory">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...spaSchema, faqSchema]) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <VisitPlanner />
      </body>
    </html>
  );
}
