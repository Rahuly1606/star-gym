import { site } from "@/data/site";

/** Join class names, filtering falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** WhatsApp deep link with an optional contextual message. */
export function whatsappHref(message?: string) {
  const text = message?.trim() || site.whatsappMessage;
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telHref = `tel:${site.phone.tel}`;

/** Google Maps directions to the gym. */
export const directionsHref = site.socials.googleDirections;

/** Smooth scroll for hash links with reduced-motion respect. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Simple clamp helper for numeric ranges. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
