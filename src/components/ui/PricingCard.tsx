import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import type { MembershipPlan } from "@/data/memberships";
import { whatsappHref, cn } from "@/lib/utils";

/**
 * Premium membership card. Pricing is shown as "Contact for pricing" until
 * the gym supplies verified numbers — no invented prices, ever.
 */
export function PricingCard({ plan }: { plan: MembershipPlan }) {
  const featured = plan.featured;
  const enquiryHref = `/contact?type=membership&plan=${plan.id}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col p-7 transition-colors duration-500 sm:p-9",
        featured
          ? "bg-accent text-ink"
          : "border border-line bg-ink-card hover:border-strong",
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-7 inline-flex items-center bg-ink px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-accent sm:left-9">
          Recommended plan
        </span>
      )}

      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.26em]",
            featured ? "text-ink/70" : "text-fg-muted",
          )}
        >
          {plan.duration}
        </span>
        <span
          className={cn(
            "font-mono text-[10px] tracking-[0.2em]",
            featured ? "text-ink/60" : "text-fg-muted",
          )}
        >
          0{plan.id === "monthly" ? 1 : plan.id === "quarterly" ? 2 : 3}
        </span>
      </div>

      <h3
        className={cn(
          "display mt-6 text-[2rem] leading-none",
          featured ? "text-ink" : "text-fg",
        )}
      >
        {plan.name}
      </h3>

      <div className="mt-6 border-b pb-6" style={{ borderColor: featured ? "rgba(5,5,5,0.18)" : undefined }}>
        <p
          className={cn(
            "display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-none",
            featured ? "text-ink" : "text-accent",
          )}
        >
          Contact
          <span className="ml-2 font-mono text-[clamp(0.7rem,1vw,0.85rem)] font-normal uppercase tracking-[0.2em]">
            for pricing
          </span>
        </p>
        <p
          className={cn(
            "mt-3 text-[13px] leading-relaxed",
            featured ? "text-ink/75" : "text-fg-2",
          )}
        >
          {plan.summary}
        </p>
      </div>

      <dl className="mt-6 space-y-3">
        {plan.facts.map((fact) => (
          <div key={fact.label} className="flex items-center justify-between gap-4">
            <dt
              className={cn(
                "font-mono text-[9px] uppercase tracking-[0.2em]",
                featured ? "text-ink/60" : "text-fg-muted",
              )}
            >
              {fact.label}
            </dt>
            <dd
              className={cn(
                "flex items-center gap-2 text-right text-[12px]",
                featured ? "text-ink" : "text-fg-2",
              )}
            >
              <Check
                className={cn("h-3.5 w-3.5", featured ? "text-ink" : "text-accent")}
                strokeWidth={2}
                aria-hidden
              />
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-col gap-3 pt-1">
        <Link
          href={enquiryHref}
          className={cn(
            "group/cta flex h-12 items-center justify-between px-5 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300",
            featured
              ? "bg-ink text-fg hover:bg-ink-2"
              : "border border-strong text-fg hover:border-accent hover:text-accent",
          )}
        >
          Enquire now
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden
          />
        </Link>
        <a
          href={whatsappHref(plan.enquiryMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "text-center font-mono text-[9px] uppercase tracking-[0.22em] underline-offset-4 transition-opacity hover:underline",
            featured ? "text-ink/70" : "text-fg-muted hover:text-fg-2",
          )}
        >
          Or ask on WhatsApp
        </a>
      </div>
    </article>
  );
}
