import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { TrainerShowcase } from "@/components/sections/TrainerShowcase";
import { StartCTA } from "@/components/sections/StartCTA";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trainers",
  description:
    "The people behind your progress at STARS GYM, Tadepalle. Verified instructor profiles are being finalised — no fictional staff are presented.",
  path: "/trainers",
});

const profileFields = [
  { label: "Name", value: "Verified full name" },
  { label: "Role", value: "Specialisation on the floor" },
  { label: "Experience", value: "Years of coaching practice" },
  { label: "Certifications", value: "Credentials, confirmed" },
];

export default function TrainersPage() {
  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-[104px] sm:pt-[112px] lg:pb-20">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Trainers" }]} />

          <div className="mt-12 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal className="mb-8 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">The coaching team</span>
              </Reveal>
              <h1 className="display text-[clamp(2.7rem,6.6vw,6.8rem)] leading-[0.86]">
                <SplitText as="span" text="The people behind" className="block text-fg" immediate />
                <SplitText as="span" text="your progress." className="block text-accent" delay={0.12} immediate />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-fg-2">
                  Great coaching is quiet, patient and personal. The STARS GYM coaching team is
                  being profiled here — with verified names, experience and credentials only.
                </p>
              </Reveal>
            </div>
            <div className="hidden lg:col-span-4 lg:block">
              <MediaReveal
                img={images.trainerSlot2}
                aspect="aspect-[4/3.4]"
                sizes="30vw"
                priority
              />
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  Profiles forming
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  No fictional staff
                </span>
              </div>
            </div>
          </div>

          <Reveal delay={0.2} className="mt-10 flex items-start gap-3 border border-line bg-ink-card p-5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
            <p className="max-w-3xl text-[12px] leading-relaxed text-fg-muted">
              No trainer names, qualifications or biographies have been supplied by the gym yet.
              Every slot below is therefore a clearly-labelled placeholder — this site never
              presents fictional people as real employees.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ——— Roster ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x py-20 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">The roster</span>
              </Reveal>
              <SplitText
                as="h2"
                text="Instructor profiles."
                className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-fg"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="max-w-xs text-[13px] leading-relaxed text-fg-muted">
                Select a slot to preview how each verified profile will be presented.
              </p>
            </Reveal>
          </div>

          <TrainerShowcase className="mt-12 lg:mt-16" />
        </div>
      </section>

      {/* ——— What each profile includes ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">Published with care</span>
            </Reveal>
            <SplitText
              as="h2"
              text="What every profile will include."
              className="display text-[clamp(2rem,3.8vw,3.8rem)] text-fg"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[14px] leading-relaxed text-fg-2">
                Profiles go live only after the gym confirms each detail. Until then, we publish
                placeholders — never invented people.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Button href="/contact?type=trainer" arrow="right">
                Enquire about coaching
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {profileFields.map((field, i) => (
                <Reveal key={field.label} delay={i * 0.07} className="group bg-ink p-6 sm:p-7">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-accent">0{i + 1}</span>
                  <p className="mt-6 display text-xl text-fg">{field.label}</p>
                  <p className="mt-2 text-[12px] text-fg-muted">{field.value}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StartCTA
        eyebrow="Train with the team"
        title="Progress is coached."
        description="Ask about training guidance, program selection and how the STARS GYM team can support your goals."
        accentWordIndex={1}
      />
    </>
  );
}
