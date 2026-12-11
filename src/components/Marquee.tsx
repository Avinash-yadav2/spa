const ITEMS = ["Deep Tissue", "Ayurvedic Abhyanga", "Balinese Heritage", "Gua Sha Facial", "Herbal Potli", "Couple Sanctuary", "Kansa Glow", "Swedish Calm"];

export default function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className={`overflow-hidden border-y py-5 ${dark ? "border-ivory/10 bg-emeraldDeep text-ivory" : "border-mist bg-ivory text-emeraldDeep"}`}>
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-3xl italic sm:text-4xl">
            {t} <span className="text-base not-italic text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
