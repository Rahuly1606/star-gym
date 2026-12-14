import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { programBySlug, programEnquiryMessage, programs } from "@/data/programs";
import { whatsappHref } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) {
    return { title: "Program not found" };
  }
  return pageMetadata({
    title: program.name,
    description: program.description,
    path: `/programs/${program.slug}`,
    image: program.image.src,
  });
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) notFound();

  const related = programs.filter((p) => p.slug !== program.slug).slice(0, 2);

  const atAGlance = [
    { label: "Focus", value: program.name },
    { label: "Level", value: "All starting points" },
    { label: "Intensity", value: "Confirmed by the team" },
    { label: "Session format", value: "Confirmed at enquiry" },
    { label: "Coaching", value: "Discussed with the gym" },
  ];

  return (
    <>
      {/* ——— Cinematic hero ——— */}
      <section className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden bg-ink pb-10 pt-32 sm:min-h-[84svh]">
        <Image
          src={program.image.src}
          alt={program.image.alt}
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover"
          style={{ objectPosition: program.image.position }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.28)_40%,rgba(5,5,5,0.92)_100%)]" />
        <div className="container-x relative">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Programs", href: "/programs" },
              { label: program.name },
            ]}
          />

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="border border-white/25 bg-ink/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-fg backdrop-blur-sm">
              Program {program.index} / 06
            </span>
            <span className="border border-accent/40 bg-accent/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-accent backdrop-blur-sm">
              Proposed training focus
            </span>
          </div>

          <h1 className="display mt-6 text-[clamp(2.8rem,8vw,8rem)] leading-[0.88] text-white">
            <SplitText as="span" text={program.name} immediate />
          </h1>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fg-2 sm:text-base">
              {program.tagline} {program.description}
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-6">
            {["Strength", "Discipline", "Consistency"].map((word, i) => (
              <span key={word} className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-2">
                {i > 0 && <span className="h-1 w-1 bg-accent" aria-hidden />}
                {word}
              </span>
            ))}
            <a
              href="#overview"
              className="ml-auto hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-2 transition-colors hover:text-accent sm:flex"
            >
              Explore the program <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ——— Overview ——— */}
      <section id="overview" className="border-t border-line bg-ink">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-accent">At a glance</p>
              <dl className="mt-5 border-t border-line">
                {atAGlance.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[12px] text-fg-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={whatsappHref(programEnquiryMessage(program.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2.5 bg-accent font-mono text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-accent-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
                <Button href="/contact?type=training" variant="outline" arrow="right" className="w-full">
                  Contact the gym
                </Button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">The approach</span>
            </Reveal>
            <SplitText
              as="h2"
              text="How this training works."
              accentWordIndex={3}
              className="display text-[clamp(2.2rem,4.4vw,4.2rem)] text-fg"
            />
            <div className="mt-8 space-y-5">
              {program.longDescription.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={i === 0 ? "text-[16px] leading-relaxed text-fg sm:text-[17px]" : "text-[15px] leading-relaxed text-fg-2"}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 flex items-start gap-3 border border-line bg-ink-card p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
              <p className="text-[12px] leading-relaxed text-fg-muted">
                Descriptions reflect general principles of this training style. Exact session
                structure, schedule and coaching are confirmed by the STARS GYM team — no
                gym-specific facilities or services are claimed here.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Objectives ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x py-20 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Training objectives</span>
              </Reveal>
              <SplitText
                as="h2"
                text="What you train for."
                className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-fg"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="max-w-xs text-[13px] leading-relaxed text-fg-muted">
                General goals of this style of training — your own targets are shaped with the
                gym team.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {program.objectives.map((objective, i) => (
              <Reveal key={objective} delay={i * 0.07} className="group flex items-start gap-5 bg-ink p-6 transition-colors duration-500 hover:bg-ink-card sm:p-8">
                <span className="display text-2xl text-accent/60 transition-colors duration-300 group-hover:text-accent">
                  0{i + 1}
                </span>
                <p className="pt-1 text-[14px] leading-relaxed text-fg-2 transition-colors duration-300 group-hover:text-fg sm:text-[15px]">
                  {objective}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Benefits ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <MediaReveal img={program.detailImage} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 40vw" />
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  {program.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  STARS GYM
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">Benefits</span>
            </Reveal>
            <SplitText
              as="h2"
              text="What it builds."
              accentWordIndex={2}
              className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-fg"
            />
            <ul className="mt-10 border-t border-line">
              {program.benefits.map((benefit, i) => (
                <Reveal key={benefit} as="li" delay={i * 0.06} className="border-b border-line">
                  <span className="group flex items-center gap-5 py-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                    </span>
                    <span className="text-[15px] text-fg-2 transition-colors duration-300 group-hover:text-fg">
                      {benefit}
                    </span>
                    <span className="ml-auto font-mono text-[9px] tracking-[0.2em] text-fg-muted">
                      0{i + 1}
                    </span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— Related ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x py-20 lg:py-28">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">Keep training</span>
              </Reveal>
              <SplitText as="h2" text="Related focuses." className="display text-[clamp(2rem,3.6vw,3.4rem)] text-fg" />
            </div>
            <Link
              href="/programs"
              className="group hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-2 transition-colors hover:text-accent sm:inline-flex"
            >
              <span className="link-underline">All programs</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <Reveal key={p.slug} y={24}>
                <ProgramCard program={p} aspect="aspect-[4/3]" compact sizes="(max-width: 640px) 100vw, 50vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Enquiry band ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x py-16 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 border border-line bg-ink-card p-7 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow-accent">Train with purpose</p>
              <p className="display mt-3 text-[clamp(1.8rem,3.4vw,3rem)] text-fg">
                Ready to start {program.name.toLowerCase()}?
              </p>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-fg-2">
                Message the team about your goals — pricing, session formats and availability are
                confirmed directly.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <a
                href={whatsappHref(programEnquiryMessage(program.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2.5 bg-accent px-6 font-mono text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-accent-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp the gym
              </a>
              <Button href="/membership#plans" variant="outline" arrow="right">
                View membership
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
