# Aaranya Sanctuary — Luxury Spa Website (Mumbai)

Next.js 15 (App Router, TypeScript) + Tailwind CSS. No extra UI or animation libraries.

## Quick start
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Booking model: call + WhatsApp only
There are **no forms** anywhere. Every "Book" action opens either a `tel:` link or a
pre-written WhatsApp message (`wa.me`). The **Visit Planner** drawer lets guests tap chips
(sanctuary, treatment, duration, guests, day, time) and sends the composed message to the
selected sanctuary's WhatsApp.

## ⚠️ Before going live — edit `src/data/spaData.ts`
- `SITE.phoneDisplay`, `SITE.phoneHref`, `SITE.whatsapp` — main concierge.
- Each location's `phoneDisplay`, `phoneHref`, `whatsapp`, `address`, `opens`, `closes`.
- WhatsApp numbers must be **WhatsApp-enabled mobiles** in international format without `+`
  (e.g. `919876543210`). The placeholder 022 landlines will not open a WhatsApp chat.
- `SITE.url`, `SITE.email`, `SITE.instagram`.
- Stats (15,000+ guests, 4.9★, "Est. 2016", therapist count) and testimonials are placeholders —
  replace with real figures/reviews.

## Pages
| Route | What's there |
|---|---|
| `/` | Hero slideshow, treatments with live price toggle, ritual finder quiz, guest journey, packages, gallery preview, locations explorer, reviews, FAQ |
| `/treatments` + `/treatments/[slug]` | Filterable menu; 8 detail pages with pressure meter, duration picker, WhatsApp booking, Service schema |
| `/packages` | Packages + WhatsApp gift vouchers |
| `/locations` + `/locations/[slug]` | Tabbed explorer with map toggle, live "Open now" (IST), 3 local-SEO pages with embedded maps |
| `/gallery` | 22 photos, category filters, masonry, lightbox (keyboard + swipe) |
| `/about`, `/contact`, `/faq` | Story & standards; per-location call/WhatsApp + one-tap message templates; full FAQ |

## Images
All photos live in `public/images/`. Gallery entries are in `GALLERY` inside `spaData.ts` —
add a file, add one line, done. Set `tall: true` for portrait shots.

## SEO
Per-page metadata + canonicals, `DaySpa` JSON-LD for each location, `Service` JSON-LD on
treatment pages, `FAQPage` schema, and a sitemap covering all 18 indexable URLs.
