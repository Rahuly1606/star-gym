import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { StartCTA } from "@/components/sections/StartCTA";
import { programs } from "@/data/programs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Programs",
  description:
    "Strength training, cardio conditioning, functional fitness, weight training, flexibility and endurance — six training focuses at STARS GYM, Tadepalle.",
  path: "/programs",
});

/** Asymmetric layout classes per card index. */
const layout = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-24",
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-6 lg:col-span-4 lg:mt-16",
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-6 lg:col-span-12",
];

const aspects = [
  "aspect-[16/11]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[16/9]",
];

export default function ProgramsPage() {  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-[104px] sm:pt-[112px] lg:pb-20">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs" }]} />

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal className="mb-8 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Training at STARS GYM</span>
              </Reveal>
              <h1 className="display text-[clamp(3rem,8.8vw,8.8rem)] leading-[0.85]">
                <SplitText as="span" text="Train with" className="block text-fg" immediate />
                <SplitText as="span" text="purpose." className="block text-accent" delay={0.12} immediate />
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-4">
              <Reveal delay={0.3}>
                <p className="max-w-sm text-[15px] leading-relaxed text-fg-2">
                  Six training focuses, one direction — a stronger, more capable you. Explore
                  each focus to understand the work and how it fits your goals.
                </p>
              </Reveal>
              <Reveal delay={0.4} className="mt-8 flex items-center gap-6 border-t border-line pt-5">
                <div>
                  <p className="display text-3xl text-accent">{programs.length}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                    Training focuses
                  </p>
                </div>
                <div className="h-10 w-px bg-line" aria-hidden />
                <div>
                  <p className="display text-3xl text-fg">All</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                    Starting levels
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Program grid ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-12 sm:gap-y-14">
            {programs.map((program, i) => (
              <Reveal key={program.slug} delay={(i % 3) * 0.05} y={30} className={layout[i]}>
                <ProgramCard
                  program={program}
                  aspect={aspects[i]}
                  sizes={i === 5 ? "100vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"}
                />
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-3.5">
                  <p className="max-w-md text-[12px] leading-relaxed text-fg-muted sm:text-[13px]">
                    {program.description}
                  </p>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                    {program.index} / 06
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex items-start gap-3 border border-line bg-ink-card p-5 lg:mt-20">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
            <p className="max-w-3xl text-[12px] leading-relaxed text-fg-muted">
              These six programs are proposed training focuses — general styles of training the
              gym can be queried about. Session formats, schedules, intensity and coaching are
              confirmed directly by the STARS GYM team. Nothing here is presented as a verified,
              separate service.
            </p>
          </Reveal>
        </div>
      </section>

      <StartCTA
        eyebrow="Not sure where to start?"
        title="Let the work decide."
        description="Tell the team what you want to change. They will point you towards the right starting focus."
        accentWordIndex={2}
      />
    </>
  );
}
