/* ------------------------------------------------------------------
   Aaranya Sanctuary — single source of truth for content.
   Replace the phone / WhatsApp numbers below with your live numbers.
   WhatsApp must be a WhatsApp-enabled mobile (country code, no "+").
------------------------------------------------------------------- */

export const SITE = {
  name: "Aaranya Sanctuary",
  shortName: "Aaranya",
  url: "https://aaranyaspa.in",
  phoneDisplay: "+91 22 4890 1120",
  phoneHref: "tel:+912248901120",
  whatsapp: "912248901120",
  email: "concierge@aaranyaspa.in",
  instagram: "https://instagram.com/aaranyaspa",
  hours: "10:00 AM – 10:00 PM · Open daily",
};

export function waLink(message: string, number: string = SITE.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export type TreatmentCategory =
  | "All"
  | "Signature Massages"
  | "Ayurveda"
  | "Facials & Skincare"
  | "Couple Rituals";

export type Duration = 60 | 90 | 120;

export interface Treatment {
  slug: string;
  name: string;
  category: Exclude<TreatmentCategory, "All">;
  tagline: string;
  description: string;
  longDescription: string;
  benefits: string[];
  idealFor: string[];
  pressure: 1 | 2 | 3 | 4 | 5;
  prices: Record<Duration, number>;
  image: string;
  detailImage: string;
  badge?: string;
}

export interface SpaLocation {
  slug: string;
  name: string;
  area: string;
  neighborhood: string;
  address: string;
  hours: string;
  opens: string; // 24h "HH:MM"
  closes: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsapp: string;
  suites: string;
  parking: string;
  landmark: string;
  highlights: string[];
  image: string;
}

export interface SpaPackage {
  slug: string;
  eyebrow: string;
  title: string;
  duration: string;
  price: number;
  priceNote: string;
  description: string;
  includes: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  guest: string;
  location: string;
  treatment: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  category: "Massage" | "Ayurveda" | "Facials" | "Couples" | "Interiors" | "Rituals";
  tall?: boolean;
}

export const CATEGORIES: TreatmentCategory[] = [
  "All",
  "Signature Massages",
  "Ayurveda",
  "Facials & Skincare",
  "Couple Rituals",
];

export const TREATMENTS: Treatment[] = [
  {
    slug: "deep-tissue-recovery",
    name: "Deep Tissue Recovery",
    category: "Signature Massages",
    tagline: "Targeted myofascial release for urban fatigue",
    description:
      "Slow, deliberate forearm and thumb pressure reaching deeper muscle layers to release chronic neck, shoulder and lower-back tension.",
    longDescription:
      "Built for desk-bound shoulders, long commutes and weekend athletes. Your therapist maps tension points before the session, then works slowly through the fascia with a warm arnica and wintergreen blend. Expect firm, focused pressure that eases as the muscle lets go — never rushed, never sharp.",
    benefits: ["Relieves muscular stiffness", "Improves posture & mobility", "Warm arnica oil blend"],
    idealFor: ["Desk & laptop strain", "Gym recovery", "Chronic back knots"],
    pressure: 5,
    prices: { 60: 3800, 90: 5200, 120: 6600 },
    image: "/images/massage-therapy.jpg",
    detailImage: "/images/massage-portrait.jpg",
    badge: "Most requested",
  },
  {
    slug: "swedish-calm-therapy",
    name: "Swedish Calm Therapy",
    category: "Signature Massages",
    tagline: "Long, rhythmic strokes for nervous-system rest",
    description:
      "Classic effleurage and gentle kneading with warm cold-pressed sweet almond and lavender oils for complete stillness.",
    longDescription:
      "The gentlest way in. Long flowing strokes slow the breath and quiet a busy mind, while lavender and sweet almond oil soften the skin. A first-visit favourite and the treatment most guests fall asleep in.",
    benefits: ["Reduces stress", "Enhances circulation", "Promotes restorative sleep"],
    idealFor: ["First-time guests", "Poor sleep", "Mental fatigue"],
    pressure: 2,
    prices: { 60: 3400, 90: 4800, 120: 6100 },
    image: "/images/hero-banner.jpg",
    detailImage: "/images/massage-hands.jpg",
  },
  {
    slug: "balinese-heritage-massage",
    name: "Balinese Heritage Massage",
    category: "Signature Massages",
    tagline: "Acupressure, stretching and warm spice aromatics",
    description:
      "A grounding fusion of gentle stretching, palm pressure and sandalwood-vetiver oil to restore energy after long workweeks.",
    longDescription:
      "Rooted in Indonesian village healing, this ritual layers palm and thumb acupressure with assisted stretches and rolling strokes. Sandalwood and vetiver keep it earthy and grounding — ideal after a flight or a heavy week.",
    benefits: ["Balances energy", "Eases jet lag & travel strain", "Deep sensory calm"],
    idealFor: ["Frequent flyers", "Stiff hips & hamstrings", "Low energy"],
    pressure: 3,
    prices: { 60: 3600, 90: 5000, 120: 6400 },
    image: "/images/massage-hands.jpg",
    detailImage: "/images/spa-apothecary.jpg",
  },
  {
    slug: "ayurvedic-abhyanga-kansa",
    name: "Ayurvedic Abhyanga & Kansa",
    category: "Ayurveda",
    tagline: "Dosha-balanced warm herbal oil therapy",
    description:
      "Synchronised oil therapy tailored to your constitution, finished with a handcrafted bronze Kansa wand ritual.",
    longDescription:
      "A short dosha consultation guides the choice of warm medicated oil. Rhythmic, synchronised strokes nourish skin and joints, and a bronze Kansa wand closes the ritual on the feet and face. Finished with a 15-minute herbal steam.",
    benefits: ["Nourishes skin & joints", "Balances Vata & Pitta", "Includes 15-min herbal steam"],
    idealFor: ["Dry skin & joints", "Anxiety & restlessness", "Seasonal reset"],
    pressure: 3,
    prices: { 60: 4200, 90: 5800, 120: 7200 },
    image: "/images/ayurveda-therapy.jpg",
    detailImage: "/images/ayurveda-touch.jpg",
    badge: "Signature",
  },
  {
    slug: "warm-herbal-potli",
    name: "Warm Herbal Potli Therapy",
    category: "Ayurveda",
    tagline: "Heated herb poultices for joint relief",
    description:
      "Hand-tied linen boluses of roasted ginger, turmeric and eucalyptus in warm sesame oil to soothe muscles and joints.",
    longDescription:
      "A traditional Kerala technique. Herb-filled potlis are heated in sesame oil and pressed in rhythmic circles along the body, delivering deep, moist warmth into stiff joints and tired muscles.",
    benefits: ["Soothes inflammation", "Deep thermal release", "Traditional Kerala technique"],
    idealFor: ["Stiff joints", "Monsoon aches", "Post-travel heaviness"],
    pressure: 3,
    prices: { 60: 4400, 90: 6000, 120: 7500 },
    image: "/images/kansa-detail.jpg",
    detailImage: "/images/ayurveda-ritual.jpg",
  },
  {
    slug: "botanical-sculpt-gua-sha",
    name: "Botanical Sculpt & Gua Sha Facial",
    category: "Facials & Skincare",
    tagline: "Lymphatic drainage & barrier-repair skincare",
    description:
      "Saffron and niacinamide actives with cooling jade gua sha lifting to depuff, brighten and hydrate city-stressed skin.",
    longDescription:
      "A clean, fragrance-free facial for skin that lives in Mumbai's humidity and pollution. Double cleanse, gentle enzyme exfoliation, then jade gua sha sculpting to drain puffiness and lift — finished with a barrier-repair mask.",
    benefits: ["Visibly lifts & depuffs", "Repairs pollution stress", "Fragrance-free actives"],
    idealFor: ["Dull or puffy skin", "Pre-event glow", "Sensitive skin"],
    pressure: 1,
    prices: { 60: 4000, 90: 5400, 120: 6800 },
    image: "/images/facial-therapy.jpg",
    detailImage: "/images/facial-ritual.jpg",
    badge: "Clean skincare",
  },
  {
    slug: "saffron-kansa-glow",
    name: "Saffron & Kansa Glow Ritual",
    category: "Facials & Skincare",
    tagline: "Ayurvedic facial sculpting for luminous clarity",
    description:
      "Enzymatic exfoliation, rosewater compress and rhythmic Kansa marma-point massage for calm, even-toned radiance.",
    longDescription:
      "Saffron, rose and the cooling bronze of a Kansa wand. Marma-point massage releases jaw and brow tension while a saffron mask evens tone. Calm, glowing skin without harsh peels.",
    benefits: ["Softens tension lines", "Boosts micro-circulation", "Safe for sensitive skin"],
    idealFor: ["Uneven tone", "Jaw & brow tension", "Bridal prep"],
    pressure: 1,
    prices: { 60: 3800, 90: 5100, 120: 6400 },
    image: "/images/botanical-facial.jpg",
    detailImage: "/images/gua-sha-detail.jpg",
  },
  {
    slug: "private-couple-sanctuary",
    name: "Private Couple Sanctuary Ritual",
    category: "Couple Rituals",
    tagline: "Side-by-side massage & sunken limestone soak",
    description:
      "Synchronised aromatherapy massage, jasmine floral soak and Darjeeling tea service in your own private suite.",
    longDescription:
      "Your suite, your pace. Two therapists work in sync through a full-body aromatherapy massage, then the room is yours for a warm jasmine soak in a sunken limestone bath and a private tea service. Price is per couple.",
    benefits: ["Private sunken stone bath", "Ensuite rain shower & steam", "Price is per couple"],
    idealFor: ["Anniversaries", "Birthdays", "Quiet weekends"],
    pressure: 2,
    prices: { 60: 7400, 90: 9800, 120: 12400 },
    image: "/images/couple-massage.jpg",
    detailImage: "/images/couple-ritual.jpg",
    badge: "Couple suite",
  },
];

export const PACKAGES: SpaPackage[] = [
  {
    slug: "mumbai-urban-reset",
    eyebrow: "Half-day retreat",
    title: "The Mumbai Urban Reset",
    duration: "150 min",
    price: 7900,
    priceNote: "per guest",
    description:
      "For founders, creatives and frequent flyers who need a full physical and mental reset without leaving the city.",
    includes: [
      "90-min Deep Tissue or Balinese massage",
      "30-min mineral sea-salt body polish",
      "30-min express botanical facial & steam",
    ],
    image: "/images/massage-therapy.jpg",
  },
  {
    slug: "evening-sanctuary-for-two",
    eyebrow: "Private suite for two",
    title: "Evening Sanctuary for Two",
    duration: "120 min",
    price: 11800,
    priceNote: "per couple",
    description:
      "Anniversaries or quiet weekends inside a sunlit limestone suite reserved exclusively for two.",
    includes: [
      "75-min synchronised aromatherapy massage",
      "30-min jasmine sunken-stone soak",
      "15-min private tea & fruit platter",
    ],
    image: "/images/couple-suite.jpg",
  },
  {
    slug: "aaranya-quiet-membership",
    eyebrow: "Quarterly & annual",
    title: "Aaranya Quiet Membership",
    duration: "6 or 12 sessions",
    price: 21000,
    priceNote: "from, 6 sessions",
    description:
      "Consistent monthly bodywork with priority weekend slots across Bandra West, Juhu and Lower Parel.",
    includes: [
      "Save up to 22% on 60 & 90-min therapies",
      "Complimentary guest pass & birthday ritual",
      "Valid across all three sanctuaries",
    ],
    image: "/images/ayurveda-therapy.jpg",
  },
];

export const LOCATIONS: SpaLocation[] = [
  {
    slug: "bandra-west",
    name: "Aaranya Bandra West",
    area: "Bandra West",
    neighborhood: "Pali Hill, Bandra West, Mumbai 400050",
    address: "Level 2, Courtyard House, 16th Road, Pali Hill, Bandra West, Mumbai 400050",
    hours: "10:00 AM – 10:00 PM · Open daily",
    opens: "10:00",
    closes: "22:00",
    phoneDisplay: "+91 22 4890 1120",
    phoneHref: "tel:+912248901120",
    whatsapp: "912248901120",
    suites: "7 private suites · 2 couple sanctuaries",
    parking: "Complimentary valet at the main gate",
    landmark: "Off 16th Road, a short walk from Pali Market",
    highlights: ["Ensuite steam & rain shower", "Private limestone soaking tub", "Ayurveda consultation desk"],
    image: "/images/hero-sanctuary.jpg",
  },
  {
    slug: "juhu",
    name: "Aaranya Juhu",
    area: "Juhu",
    neighborhood: "Juhu Tara Road, Mumbai 400049",
    address: "Ground & First Floor, Villa Veranda, near Juhu Tara Road, Juhu, Mumbai 400049",
    hours: "10:00 AM – 10:00 PM · Open daily",
    opens: "10:00",
    closes: "22:00",
    phoneDisplay: "+91 22 4890 1140",
    phoneHref: "tel:+912248901140",
    whatsapp: "912248901140",
    suites: "6 garden-view suites · 1 couple sanctuary",
    parking: "Dedicated covered guest parking",
    landmark: "Minutes from Juhu Beach",
    highlights: ["Natural daylight courtyard", "Foot reflexology lounge", "Organic herbal tea bar"],
    image: "/images/couple-suite.jpg",
  },
  {
    slug: "lower-parel",
    name: "Aaranya Lower Parel",
    area: "Lower Parel",
    neighborhood: "Senapati Bapat Marg, Lower Parel, Mumbai 400013",
    address: "Suite 402, The Conservatory, Senapati Bapat Marg, Lower Parel, Mumbai 400013",
    hours: "10:30 AM – 10:30 PM · Open daily",
    opens: "10:30",
    closes: "22:30",
    phoneDisplay: "+91 22 4890 1160",
    phoneHref: "tel:+912248901160",
    whatsapp: "912248901160",
    suites: "8 executive suites · express recovery pods",
    parking: "Basement valet & tower drop-off",
    landmark: "Walkable from the Lower Parel office towers",
    highlights: ["Post-work executive recovery", "Jet-lag & deep tissue specialists", "Corporate wellness desk"],
    image: "/images/treatment-suite.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    guest: "Meera Deshmukh",
    location: "Bandra West",
    treatment: "Ayurvedic Abhyanga & Kansa",
    quote:
      "The quietest two hours I've had in Mumbai all year. Spotless suites, zero gimmicks, and a therapist who genuinely understood my shoulder tension.",
    rating: 5,
  },
  {
    id: "t2",
    guest: "Rohan & Ananya Kulkarni",
    location: "Worli",
    treatment: "Private Couple Sanctuary Ritual",
    quote:
      "Booked the sunken stone tub suite for our anniversary. Impeccable hygiene, unhurried hospitality, and the jasmine tea afterwards felt like a resort weekend.",
    rating: 5,
  },
  {
    id: "t3",
    guest: "Siddharth Nair",
    location: "Lower Parel",
    treatment: "Deep Tissue Recovery · 90 min",
    quote:
      "Sent one WhatsApp, had a slot confirmed in minutes. Punctual start, steam right inside the room. The most disciplined spa in Central Mumbai.",
    rating: 5,
  },
  {
    id: "t4",
    guest: "Tanya Mehra",
    location: "Juhu",
    treatment: "Botanical Sculpt & Gua Sha Facial",
    quote:
      "My skin looked rested for a week. No hard selling of products, just a calm, careful facial and honest advice.",
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "How do I book an appointment?",
    answer:
      "Call us or send a WhatsApp message to the sanctuary of your choice with your preferred treatment, date and time. Our concierge confirms your slot within minutes during opening hours. No online forms, no advance payment.",
  },
  {
    id: "f2",
    question: "How far in advance should I book?",
    answer:
      "Same-day appointments are often available. We suggest messaging 24 hours ahead for weekday evenings and 48 hours ahead for weekend couple suites.",
  },
  {
    id: "f3",
    question: "Are all therapists certified?",
    answer:
      "Yes. Every therapist holds accredited bodywork or Ayurvedic certification and completes over 300 hours of in-house training in anatomy, pressure calibration and hygiene protocols.",
  },
  {
    id: "f4",
    question: "What hygiene and privacy standards do you follow?",
    answer:
      "Every suite has an ensuite shower and steam. Linens are laundered at hospital-grade temperatures, disposable undergarments are provided, and rooms are sanitised for 20 minutes between guests.",
  },
  {
    id: "f5",
    question: "Do you offer couple packages and gift vouchers?",
    answer:
      "Yes. Bandra West and Juhu have private couple suites with sunken limestone baths. Digital and boxed gift vouchers are available — just WhatsApp us the amount or treatment and the recipient's name.",
  },
  {
    id: "f6",
    question: "What payment methods do you accept?",
    answer:
      "UPI, all major Indian and international cards, net banking and cash at the sanctuary desk. Payment is taken after your treatment.",
  },
  {
    id: "f7",
    question: "What should I do when I arrive?",
    answer:
      "Arrive 15 minutes early for a welcome tea and a short consultation about pressure, focus areas and any health conditions. Everything else — robes, slippers, toiletries — is provided.",
  },
];

export const GALLERY: GalleryItem[] = [
  { src: "/images/hero-sanctuary.jpg", title: "Travertine Reflection Pool", caption: "Bandra West flagship", category: "Interiors" },
  { src: "/images/massage-portrait.jpg", title: "Deep Tissue Recovery", caption: "Slow, focused pressure", category: "Massage", tall: true },
  { src: "/images/couple-massage.jpg", title: "Couple Sanctuary Ritual", caption: "Two therapists, in sync", category: "Couples" },
  { src: "/images/kansa-detail.jpg", title: "Bronze Kansa Wand", caption: "Hand-forged in Kerala", category: "Rituals" },
  { src: "/images/ayurveda-touch.jpg", title: "Shiro Abhyanga", caption: "Warm herbal scalp oiling", category: "Ayurveda", tall: true },
  { src: "/images/facial-therapy.jpg", title: "Botanical Facial", caption: "Clean, fragrance-free actives", category: "Facials" },
  { src: "/images/couple-suite.jpg", title: "Sunken Limestone Bath", caption: "Juhu couple suite", category: "Couples" },
  { src: "/images/hero-banner.jpg", title: "Aromatherapy Back Ritual", caption: "Garden-view suite", category: "Massage" },
  { src: "/images/pool-corridor.jpg", title: "The Long Pool", caption: "Light through linen", category: "Interiors", tall: true },
  { src: "/images/gua-sha-detail.jpg", title: "Jade Gua Sha", caption: "Lymphatic sculpting", category: "Facials" },
  { src: "/images/treatment-suite.jpg", title: "Daylight Therapy Suite", caption: "Limewash walls, organic linen", category: "Interiors" },
  { src: "/images/couple-ritual.jpg", title: "Synchronised Strokes", caption: "Couple aromatherapy", category: "Couples", tall: true },
  { src: "/images/ayurveda-ritual.jpg", title: "Herbal Oil Craft", caption: "Small-batch, cold-pressed", category: "Ayurveda" },
  { src: "/images/massage-hands.jpg", title: "Hands That Listen", caption: "Pressure calibrated to you", category: "Massage" },
  { src: "/images/facial-ritual.jpg", title: "Saffron Glow Ritual", caption: "Marma-point facial massage", category: "Facials", tall: true },
  { src: "/images/pool-blossoms.jpg", title: "Frangipani Float", caption: "Fresh flowers, every morning", category: "Rituals" },
  { src: "/images/ayurveda-therapy.jpg", title: "Dosha Consultation", caption: "Therapy tailored to you", category: "Ayurveda" },
  { src: "/images/suite-portrait.jpg", title: "Prepared for You", caption: "Warm towels, quiet room", category: "Interiors", tall: true },
  { src: "/images/botanical-facial.jpg", title: "The Apothecary", caption: "Plant oils & serums", category: "Rituals" },
  { src: "/images/spa-apothecary.jpg", title: "Brass & Botanicals", caption: "Welcome ritual tray", category: "Rituals" },
  { src: "/images/suite-loungers.jpg", title: "Garden Loungers", caption: "Rest after your soak", category: "Interiors" },
  { src: "/images/massage-therapy.jpg", title: "Travertine Massage Suite", caption: "Lower Parel", category: "Massage" },
];

export const JOURNEY = [
  { step: "01", title: "Message or call", text: "Tell us the treatment, sanctuary and time that suits you. We confirm in minutes." },
  { step: "02", title: "Welcome tea", text: "Arrive 15 minutes early for a warm herbal infusion and a cool towel." },
  { step: "03", title: "Consultation", text: "A short chat about pressure, focus areas and anything we should know." },
  { step: "04", title: "Your treatment", text: "Phones away. Warm oils, quiet room, unhurried hands." },
  { step: "05", title: "Steam & rest", text: "Ensuite steam and shower, then time in the lounge — no rush to leave." },
];
