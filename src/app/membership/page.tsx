import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { FAQ } from "@/components/ui/FAQ";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { StartCTA } from "@/components/sections/StartCTA";
import { memberships } from "@/data/memberships";
import { faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { directionsHref, telHref, whatsappHref } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Membership",
  description:
    "Monthly, quarterly and annual membership options at STARS GYM, Tadepalle. Contact the gym for current pricing and inclusions.",
  path: "/membership",
});

const steps = [
  {
    index: "01",
    title: "Call or message",
    copy: "Ring the gym or send a WhatsApp message with the plan you are considering.",
  },
  {
    index: "02",
    title: "Discuss your goals",
    copy: "The team shares current pricing, inclusions and answers your questions honestly.",
  },
  {
    index: "03",
    title: "Visit and confirm",
    copy: "Walk in, see the floor for yourself and complete your joining formalities with the gym.",
  },
];

const membershipFaqs = faqs.filter(
  (f) => f.category === "Membership & Pricing" || f.category === "Location & Contact",
);

export default function MembershipPage() {
  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-[104px] sm:pt-[112px] lg:pb-20">
        <span
          className="pointer-events-none absolute right-0 top-24 select-none font-mono text-[clamp(9rem,24vw,24rem)] font-bold leading-none tracking-tighter text-white/[0.03]"
          aria-hidden
        >
          03
        </span>
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Membership" }]} />

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal className="mb-8 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Membership</span>
              </Reveal>
              <h1 className="display text-[clamp(2.7rem,6.8vw,6.8rem)] leading-[0.86]">
                <SplitText as="span" text="Invest in" className="block text-fg" immediate />
                <SplitText as="span" text="your strength." className="block text-accent" delay={0.12} immediate />
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              <Reveal delay={0.3}>
                <p className="max-w-sm text-[15px] leading-relaxed text-fg-2">
                  Three commitment options, one serious approach to training. Current pricing is
                  shared directly by the gym — never invented here.
                </p>
              </Reveal>
              <Reveal delay={0.4} className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5">
                <div>
                  <p className="display text-3xl text-accent">03</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                    Plan durations
                  </p>
                </div>
                <div>
                  <p className="display text-3xl text-fg">INR</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                    Pricing on enquiry
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Plans ——— */}
      <section id="plans" className="scroll-mt-24 border-t border-line bg-ink">
        <div className="container-x py-16 lg:py-24">
          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
            {memberships.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 0.1} y={30}>
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 text-[11px] leading-relaxed text-fg-muted">
              Prices, inclusions and joining formalities are confirmed by STARS GYM on call or
              WhatsApp. Enquiring commits you to nothing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ——— How it works ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x py-20 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Enquiring</span>
              </Reveal>
              <SplitText
                as="h2"
                text="Three steps to start."
                className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-fg"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="max-w-xs text-[13px] leading-relaxed text-fg-muted">
                No online checkout, no pressure — just a conversation with the team and a visit.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.08} className="group bg-ink p-7 transition-colors duration-500 hover:bg-ink-card sm:p-9">
                <span className="display text-[3.4rem] leading-none text-white/10 transition-colors duration-500 group-hover:text-accent/40">
                  {step.index}
                </span>
                <h3 className="mt-6 text-[16px] font-medium text-fg">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-fg-2">{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Membership FAQ ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Membership questions</span>
              </Reveal>
              <SplitText
                as="h2"
                text="Before you join."
                accentWordIndex={2}
                className="display text-[clamp(2.2rem,4.2vw,4.2rem)] text-fg"
              />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-fg-2">
                  Everything answered here comes from confirmed gym information. For anything
                  else, call or message directly.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <FAQ items={membershipFaqs} defaultOpenId="plans" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Contact strip ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x grid gap-px overflow-hidden border-b border-line py-0 sm:grid-cols-3">
          <a href={telHref} className="group flex items-start gap-4 py-8 pr-6 transition-colors sm:py-10">
            <Phone className="mt-1 h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Call the gym</span>
              <span className="mt-2 block text-[15px] text-fg transition-colors group-hover:text-accent">{site.phone.display}</span>
            </span>
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-8 sm:border-l sm:border-line sm:px-6 sm:py-10">
            <WhatsAppIcon className="mt-0.5 h-5 w-5 text-accent" />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">WhatsApp</span>
              <span className="mt-2 block text-[15px] text-fg transition-colors group-hover:text-accent">Message the team</span>
            </span>
          </a>
          <div className="flex items-start gap-4 py-8 sm:border-l sm:border-line sm:px-6 sm:py-10">
            <Clock className="mt-1 h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Hours</span>
              <span className="mt-2 block text-[13px] leading-relaxed text-fg-2">
                Mon–Sat · 6–11 AM / 4–9 PM
                <br />
                <span className="text-fg-muted">Sunday timings not published</span>
              </span>
            </span>
          </div>
        </div>
      </section>

      <StartCTA
        eyebrow="Ready when you are"
        title="Commit to the work."
        description="Ask about the plan that fits your goals — pricing and inclusions confirmed directly by the team."
        accentWordIndex={2}
      />
    </>
  );
}
