import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { SplitText } from "@/components/ui/SplitText";
import { StarRating } from "@/components/ui/StarRating";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navItems, site } from "@/data/site";
import { programs } from "@/data/programs";
import { directionsHref, telHref, whatsappHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2">
      <div className="container-x">
        {/* Main columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-4 lg:grid-cols-12 lg:py-20">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-fg-2">
              A fitness centre in Tadepalle built around one idea — show up, work
              hard and become stronger than yesterday.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <StarRating score={site.rating.score} />
              <span className="text-[12px] text-fg-2">
                <span className="text-fg">{site.rating.score}</span> · {site.rating.reviews} Google
                reviews
              </span>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STARS GYM on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STARS GYM on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STARS GYM on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-fg-2 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Programs */}
          <nav aria-label="Programs" className="lg:col-span-2">
            <p className="eyebrow mb-5">Programs</p>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="text-[13px] text-fg-2 transition-colors hover:text-accent"
                  >
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div className="lg:col-span-2">
            <p className="eyebrow mb-5">Visit</p>
            <address className="not-italic">
              <a
                href={site.socials.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-3 text-[13px] leading-relaxed text-fg-2 transition-colors hover:text-fg"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent" strokeWidth={1.5} />
                <span>{site.address.full}</span>
              </a>
            </address>
            <a
              href={telHref}
              className="mt-4 flex items-center gap-3 text-[13px] text-fg-2 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.5} />
              {site.phone.display}
            </a>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
            >
              Get directions
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>

          {/* Hours */}
          <div className="lg:col-span-2">
            <p className="eyebrow mb-5">Opening hours</p>
            {site.hours.map((entry) => (
              <div key={entry.days} className="mb-4">
                <p className="mb-1 flex items-center gap-2 text-[12px] font-medium text-fg">
                  <Clock className="h-3.5 w-3.5 text-fg-muted" strokeWidth={1.5} aria-hidden />
                  {entry.days}
                </p>
                {entry.windows.map((w) => (
                  <p key={w} className="pl-[22px] font-mono text-[11px] leading-relaxed text-fg-2">
                    {w}
                  </p>
                ))}
              </div>
            ))}
            <Link
              href="/membership#plans"
              className="mt-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
            >
              Join STARS GYM
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="relative select-none border-t border-line pt-8 sm:pt-10" aria-hidden="true">
          <SplitText
            text="STARS GYM"
            className="display block whitespace-nowrap text-[15.2vw] leading-[0.78] text-accent"
            wordClassName="pb-[0.04em]"
            stagger={0.12}
          />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-line py-6 pb-24 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
            © {new Date().getFullYear()} {site.name} · All rights reserved
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
            Photography is illustrative until official gym photos are supplied
          </p>
        </div>
      </div>
    </footer>
  );
}
