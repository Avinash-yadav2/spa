import Image from "next/image";
import { SITE, waLink } from "@/data/spaData";
import Reveal from "./ui/Reveal";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";

export default function CtaBand({
  title = "Your quiet hour",
  italic = "is one message away.",
  message = "Hi Aaranya, I'd like to book a spa appointment.",
}: { title?: string; italic?: string; message?: string }) {
  return (
    <section className="relative overflow-hidden bg-emeraldInk text-ivory">
      <Image src="/images/pool-blossoms.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="container-x relative grid items-center gap-10 py-24 md:grid-cols-[1.4fr_1fr] md:py-32">
        <Reveal>
          <p className="eyebrow">Open daily · {SITE.hours.split("·")[0]}</p>
          <h2 className="h-display mt-4 text-[clamp(2.6rem,6vw,5.5rem)]">
            {title}<br /><span className="italic text-goldSoft">{italic}</span>
          </h2>
        </Reveal>
        <Reveal delay={150} className="flex flex-col gap-3">
          <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-wa !py-5 text-xs">
            <WhatsAppIcon width={20} height={20} /> Message on WhatsApp
          </a>
          <a href={SITE.phoneHref} className="btn-ghost-light !py-5 text-xs">
            <PhoneIcon width={18} height={18} /> {SITE.phoneDisplay}
          </a>
          <p className="mt-2 text-center text-xs text-ivory/60">No forms. No advance payment. Reply in minutes.</p>
        </Reveal>
      </div>
    </section>
  );
}
