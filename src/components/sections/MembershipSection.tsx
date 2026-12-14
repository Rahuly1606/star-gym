import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal } from "@/components/ui/Reveal";
import { memberships } from "@/data/memberships";

export function MembershipSection() {
  return (
    <section id="plans" className="section-pad scroll-mt-24 border-t border-line bg-ink-2">
      <div className="container-x">
        <SectionHeading
          eyebrow="08 — Membership"
          title="Choose your membership."
          accentWordIndex={1}
          description="Three ways to commit to your training. Pricing and inclusions are shared directly by the STARS GYM team — nothing on this site is invented."
          link={{ label: "Membership details", href: "/membership" }}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-5 lg:mt-20 lg:gap-6">
          {memberships.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.1} y={30}>
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-fg-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" aria-hidden />
            Enquiring does not commit you to anything. Current fees, inclusions and
            joining formalities are confirmed by the gym on call or WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
