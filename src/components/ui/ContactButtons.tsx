import { SITE, waLink } from "@/data/spaData";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export function CallButton({
  href = SITE.phoneHref,
  label = "Call now",
  variant = "dark",
  className = "",
}: { href?: string; label?: string; variant?: "dark" | "gold" | "ghost-light" | "ghost-dark"; className?: string }) {
  return (
    <a href={href} className={`btn-${variant} ${className}`} aria-label={`${label} — ${SITE.phoneDisplay}`}>
      <PhoneIcon /> {label}
    </a>
  );
}

export function WhatsAppButton({
  message = "Hi Aaranya, I'd like to book a spa appointment.",
  number = SITE.whatsapp,
  label = "WhatsApp",
  className = "",
}: { message?: string; number?: string; label?: string; className?: string }) {
  return (
    <a href={waLink(message, number)} target="_blank" rel="noopener noreferrer" className={`btn-wa ${className}`}>
      <WhatsAppIcon /> {label}
    </a>
  );
}
