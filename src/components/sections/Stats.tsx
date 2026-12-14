import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const stats = [
  {
    value: site.rating.score,
    decimals: 1,
    suffix: "",
    label: "Google rating",
    detail: "From verified Google reviews",
    href: site.socials.googleReviews,
    external: true,
  },
  {
    value: site.rating.reviews,
    decimals: 0,
    suffix: "",
    label: "Google reviews",
    detail: "Read them directly on Google",
    href: site.socials.googleReviews,
    external: true,
  },
  {
    value: site.rating.daysOpen,
    decimals: 0,
    suffix: "",
    label: "Days open weekly",
    detail: "Monday to Saturday",
    href: null,
    external: false,
  },
];

export function Stats() {
  return (
    <section id="credibility" className="scroll-mt-24 border-y border-line bg-ink-2">
      <div className="container-x">
        <div className="flex items-center justify-between py-6">
          <Reveal className="flex items-center gap-4">
            <span className="h-px w-8 bg-accent" aria-hidden />
            <span className="eyebrow-accent">02 — Credibility</span>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-fg-muted sm:block">
              Rated by the people who train here
            </span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {stats.map((stat, i) => {
            const content = (
              <>
                <div className="flex items-baseline gap-2">
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals}
                    className="display text-[clamp(3.4rem,7vw,6.5rem)] text-accent"
                    label={`${stat.value}${stat.suffix} ${stat.label}`}
                  />
                  {stat.suffix && (
                    <span className="display text-[clamp(1.6rem,3vw,3rem)] text-accent">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-fg">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-[12px] text-fg-muted">{stat.detail}</p>
                  </div>
                  {stat.href && (
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-fg-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  )}
                </div>
              </>
            );

            return (
              <Reveal
                key={stat.label}
                delay={i * 0.12}
                className={
                  "relative py-12 sm:py-16" +
                  (i > 0 ? " border-t border-line sm:border-l sm:border-t-0 sm:pl-8 lg:pl-12" : "")
                }
              >
                {stat.href ? (
                  <Link
                    href={stat.href}
                    target={stat.external ? "_blank" : undefined}
                    rel={stat.external ? "noopener noreferrer" : undefined}
                    className="group block"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="group">{content}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
