import Reveal from "./ui/Reveal";

export default function SectionHead({ eyebrow, title, italic, text, light = false, action }: { eyebrow: string; title: string; italic?: string; text?: string; light?: boolean; action?: React.ReactNode }) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className={`h-display mt-4 text-[clamp(2.4rem,5.5vw,4.75rem)] ${light ? "text-ivory" : "text-emeraldDeep"}`}>
          {title} {italic && <span className={`italic ${light ? "text-goldSoft" : "text-gold"}`}>{italic}</span>}
        </h2>
        {text && <p className={`mt-5 max-w-xl text-base leading-relaxed ${light ? "text-ivory/70" : "text-slateMuted"}`}>{text}</p>}
      </Reveal>
      {action && <Reveal delay={150} className="shrink-0">{action}</Reveal>}
    </div>
  );
}
