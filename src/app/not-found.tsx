import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-emeraldInk pt-24 text-ivory">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1 className="h-display mt-4 text-[clamp(3rem,8vw,7rem)]">This path<br /><span className="italic text-goldSoft">leads nowhere.</span></h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-gold">Back home</Link>
          <Link href="/treatments" className="btn-ghost-light">See treatments</Link>
        </div>
      </div>
    </section>
  );
}
