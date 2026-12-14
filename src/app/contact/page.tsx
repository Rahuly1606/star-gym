import { Suspense } from "react";
import { ArrowUpRight, Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { directionsHref, telHref, whatsappHref } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact STARS GYM, Tadepalle. Call +91 98853 82525, message on WhatsApp, or send an enquiry. D-Mart backside, KLU Road, beside Bank of Baroda.",
  path: "/contact",
});

const mapHref = site.socials.googleMaps;

export default function ContactPage() {
  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-[104px] sm:pt-[112px]">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal className="mb-8 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Contact STARS GYM</span>
              </Reveal>
              <h1 className="display text-[clamp(3rem,8.6vw,8.4rem)] leading-[0.85]">
                <SplitText as="span" text="Let's get" className="block text-fg" immediate />
                <SplitText as="span" text="started." className="block text-accent" delay={0.12} immediate />
              </h1>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end lg:pb-3">
              <Reveal delay={0.3}>
                <p className="max-w-sm text-[15px] leading-relaxed text-fg-2 lg:text-right">
                  Questions about membership, training or visiting? Call, message, or prepare an
                  enquiry below — the team responds directly.
                </p>
              </Reveal>
              <Reveal delay={0.4} className="mt-3 flex w-full flex-col gap-3 sm:flex-row lg:justify-end">
                <a
                  href={telHref}
                  className="flex h-12 items-center justify-center gap-2.5 bg-accent px-6 font-mono text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-accent-hover"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  {site.phone.display}
                </a>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2.5 border border-strong px-6 font-mono text-[10px] uppercase tracking-[0.22em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Form + info ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          {/* Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-line bg-ink-card p-9">
                  <div className="h-5 w-40 animate-pulse bg-white/10" />
                  <div className="mt-6 space-y-4">
                    <div className="h-12 w-full animate-pulse bg-white/5" />
                    <div className="h-12 w-full animate-pulse bg-white/5" />
                    <div className="h-28 w-full animate-pulse bg-white/5" />
                  </div>
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Info column */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal className="border border-line bg-ink p-6">
              <div className="flex items-start justify-between gap-4">
                <MapPin className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent hover:underline"
                >
                  Directions ↗
                </a>
              </div>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                Address
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-2">{site.address.full}</p>
            </Reveal>

            <Reveal delay={0.06} className="border border-line bg-ink p-6">
              <div className="flex items-center justify-between gap-4">
                <Clock className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                  IST
                </span>
              </div>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                Opening hours
              </p>
              <div className="mt-2 space-y-2">
                {site.hours.map((entry) => (
                  <div key={entry.days}>
                    <p className="text-[13px] text-fg">{entry.days}</p>
                    {entry.windows.map((w) => (
                      <p key={w} className="text-[13px] leading-relaxed text-fg-2">
                        {w}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="border border-line bg-ink p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                Follow the gym
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[13px] text-fg-2 transition-colors hover:text-accent">
                  <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Instagram
                  <span className="ml-auto font-mono text-[9px] text-fg-muted">@stars_gym9</span>
                </a>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[13px] text-fg-2 transition-colors hover:text-accent">
                  <Facebook className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Facebook
                  <span className="ml-auto font-mono text-[9px] text-fg-muted">STARS GYM</span>
                </a>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[13px] text-fg-2 transition-colors hover:text-accent">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                  <span className="ml-auto font-mono text-[9px] text-fg-muted">Chat now</span>
                </a>
              </div>
            </Reveal>

            {/* Map link panel */}
            <Reveal delay={0.18}>
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open STARS GYM on Google Maps"
                className="group relative block overflow-hidden border border-line bg-ink transition-colors duration-500 hover:border-strong"
              >
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                  aria-hidden
                />
                <span
                  className="pointer-events-none absolute -right-4 -top-8 select-none font-mono text-[7rem] font-bold leading-none tracking-tighter text-white/[0.04]"
                  aria-hidden
                >
                  MAP
                </span>
                <div className="relative flex min-h-[248px] flex-col justify-between p-6">
                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink">
                      <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
                      Google Maps
                    </span>
                  </div>
                  <div className="mt-10">
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                      Find the gym
                    </p>
                    <p className="display mt-2 text-2xl text-fg transition-colors duration-300 group-hover:text-accent">
                      KLU Road, Tadepalle
                    </p>
                    <p className="mt-1 text-[12px] text-fg-2">
                      Kunchanapalle · Andhra Pradesh 522501
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                      Open in Google Maps
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Visit strip ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="mt-1 h-2 w-2 shrink-0 bg-accent" aria-hidden />
            <p className="max-w-xl text-[14px] leading-relaxed text-fg-2">
              Visit during opening hours to see the floor in person. Sunday timings are not
              published — please call before visiting on a Sunday.
            </p>
          </div>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 shrink-0 items-center gap-2.5 border border-strong px-6 font-mono text-[10px] uppercase tracking-[0.22em] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Get directions ↗
          </a>
        </div>
      </section>
    </>
  );
}
