import Image from "next/image";
import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  italic,
  intro,
  image,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  intro?: string;
  image: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-emeraldInk text-ivory">
      <Image src={image} alt="" fill priority sizes="100vw" className="animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-emeraldInk via-emeraldInk/60 to-emeraldInk/30" />
      <div className="container-x relative pb-14 pt-36 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/60">
          <Link href="/" className="hover:text-ivory">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span className="text-gold">/</span>
              {c.href ? <Link href={c.href} className="hover:text-ivory">{c.label}</Link> : <span className="text-ivory">{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow overflow-hidden"><span className="inline-block animate-rise">{eyebrow}</span></p>
        <h1 className="h-display mt-4 max-w-4xl text-[clamp(2.8rem,7vw,6.5rem)]">
          <span className="block overflow-hidden pb-1"><span className="inline-block animate-rise" style={{ animationDelay: "120ms" }}>{title}</span></span>
          {italic && (
            <span className="block overflow-hidden pb-1"><span className="inline-block animate-rise italic text-goldSoft" style={{ animationDelay: "260ms" }}>{italic}</span></span>
          )}
        </h1>
        {intro && <p className="mt-6 max-w-2xl animate-fadeIn text-base leading-relaxed text-ivory/80 sm:text-lg" style={{ animationDelay: "500ms" }}>{intro}</p>}
        {children && <div className="mt-8 animate-fadeIn" style={{ animationDelay: "650ms" }}>{children}</div>}
      </div>
    </section>
  );
}
