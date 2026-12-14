import {
  Repeat,
  TrendingUp,
  Target,
  Route,
  Users,
  Flag,
  Plus,
} from "lucide-react";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { images } from "@/data/images";

const benefits = [
  {
    icon: Repeat,
    title: "Consistency",
    copy: "A routine you can repeat is worth more than a perfect session you never do again.",
  },
  {
    icon: TrendingUp,
    title: "Strength development",
    copy: "Progressive work that gradually raises what your body is capable of.",
  },
  {
    icon: Target,
    title: "Fitness discipline",
    copy: "The quiet habit of showing up — on the days it is easy and the days it is not.",
  },
  {
    icon: Route,
    title: "Structured training journey",
    copy: "A clear path from where you are to where you want to be, one block at a time.",
  },
  {
    icon: Users,
    title: "Training environment",
    copy: "A floor full of people doing the work beside you, in a space built for focus.",
  },
  {
    icon: Flag,
    title: "Personal fitness goals",
    copy: "Training shaped around your own targets — not someone else's template.",
  },
];

export function BenefitsSection() {
  return (
    <section className="section-pad border-t border-line bg-ink-2">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image side */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <MediaReveal
                img={images.pressDark}
                aspect="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  The STARS GYM training floor
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  Tadepalle / AP
                </span>
              </div>
            </div>
          </div>

          {/* List side */}
          <div className="lg:col-span-7">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">05 — Benefits</span>
            </Reveal>
            <SplitText
              as="h2"
              text="What you get."
              accentWordIndex={2}
              className="display text-[clamp(2.6rem,5.4vw,5.4rem)] text-fg"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg-2">
                Training at STARS GYM is not just about what happens under the bar. It is
                a practice in consistency, discipline and self-belief — benefits that
                follow you out of the gym.
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-line">
              {benefits.map((benefit, i) => {
                const Icon = benefit.icon;
                return (
                  <Reveal key={benefit.title} as="li" delay={i * 0.06} y={16}>
                    <div className="group flex items-start gap-5 border-b border-line py-5 transition-colors duration-300 sm:gap-7 sm:py-6">
                      <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-fg-muted">
                        0{i + 1}
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-fg-2 transition-all duration-500 ease-out-expo group-hover:border-accent group-hover:text-accent">
                        <Icon
                          className="h-[18px] w-[18px] transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-[15px] font-medium text-fg transition-colors duration-300 group-hover:text-accent sm:text-base">
                            {benefit.title}
                          </h3>
                          <Plus
                            className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-500 group-hover:rotate-90 group-hover:text-accent"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                        </div>
                        <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-fg-2 sm:text-[14px]">
                          {benefit.copy}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
