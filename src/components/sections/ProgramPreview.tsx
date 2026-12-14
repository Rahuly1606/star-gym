import { Check } from "lucide-react";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { programBySlug } from "@/data/programs";

/** Editorial split preview of a single program detail page. */
export function ProgramPreview() {
  const program = programBySlug("strength-training");
  if (!program) return null;

  const meta = [
    { label: "Focus", value: "Compound strength" },
    { label: "Intensity", value: "Confirmed by the team" },
    { label: "Session format", value: "Confirmed at enquiry" },
    { label: "Coaching", value: "Discussed with the gym" },
  ];

  return (
    <section className="section-pad relative border-t border-line bg-ink">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <div className="relative lg:col-span-6">
            <span
              className="pointer-events-none absolute -left-3 -top-14 select-none font-mono text-[clamp(5rem,9vw,9rem)] font-bold leading-none tracking-tighter text-white/[0.04] sm:-top-20"
              aria-hidden
            >
              01
            </span>
            <MediaReveal
              img={program.detailImage}
              aspect="aspect-[4/5] sm:aspect-[4/4.6]"
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="w-full"
            />
            <Reveal delay={0.35} className="absolute -bottom-6 right-0 w-[78%] max-w-sm border border-line bg-ink p-5 sm:right-6 sm:w-[62%]">
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-accent">
                Featured focus — {program.index}
              </p>
              <p className="mt-2 display text-xl text-fg">{program.name}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-fg-2">
                {program.tagline} General training principles — exact sessions confirmed with the
                gym.
              </p>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="mt-8 lg:col-span-6 lg:mt-0">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">04 — The work</span>
            </Reveal>
            <SplitText
              as="h2"
              text="Train the fundamentals."
              className="display text-[clamp(2.4rem,4.6vw,4.4rem)] text-fg"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-fg-2">
                {program.longDescription[0]}
              </p>
            </Reveal>

            {/* Metadata */}
            <Reveal delay={0.22} className="mt-9 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
              {meta.map((item) => (
                <div key={item.label} className="bg-ink p-4 sm:p-5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-[13px] font-medium text-fg">{item.value}</dd>
                </div>
              ))}
            </Reveal>

            {/* Benefits */}
            <ul className="mt-8 space-y-3">
              {program.benefits.slice(0, 4).map((benefit, i) => (
                <Reveal key={benefit} as="li" delay={0.08 * i} y={14}>
                  <span className="flex items-start gap-3 text-[14px] text-fg-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} aria-hidden />
                    {benefit}
                  </span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
              <Button href={`/programs/${program.slug}`} arrow="right">
                Explore program
              </Button>
              <Button href="/contact?type=training" variant="ghost" arrow="up-right">
                Ask about training
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
