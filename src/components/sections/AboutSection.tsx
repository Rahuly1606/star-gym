import { ArrowUpRight } from "lucide-react";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";

export function AboutSection() {
  return (
    <section className="section-pad relative overflow-hidden border-t border-line bg-ink">
      {/* Ghost word behind the composition */}
      <span
        className="pointer-events-none absolute -right-6 top-10 select-none font-mono text-[clamp(4rem,11vw,11rem)] font-bold uppercase leading-none tracking-tighter text-white/[0.03]"
        aria-hidden
      >
        Stronger
      </span>

      <div className="container-x">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="order-2 lg:order-1 lg:col-span-5 lg:pt-10">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">06 — About STARS GYM</span>
            </Reveal>
            <SplitText
              as="h2"
              text="More than just a gym."
              accentWordIndex={2}
              className="display text-[clamp(2.5rem,5vw,5rem)] text-fg"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-md text-[15px] leading-relaxed text-fg-2">
                At STARS GYM, fitness is about more than lifting weights. It is about
                building consistency, discipline, strength and confidence through every
                workout.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <blockquote className="relative mt-8 border-l border-accent pl-5">
                <p className="text-[15px] leading-relaxed text-fg">
                  “Show up. Stay consistent. Become stronger.”
                </p>
                <footer className="mt-2 font-mono text-[9px] uppercase tracking-[0.26em] text-fg-muted">
                  — The STARS GYM philosophy
                </footer>
              </blockquote>
            </Reveal>
            <Reveal delay={0.28} className="mt-10">
              <Button href="/about" variant="outline" arrow="up-right">
                Discover more
              </Button>
            </Reveal>
          </div>

          {/* Images */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative">
              <MediaReveal
                img={images.interiorHall}
                aspect="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
              <div className="absolute -bottom-10 right-0 w-[42%] border border-ink bg-ink p-1.5 sm:-bottom-12 sm:right-6 sm:w-[36%]">
                <MediaReveal
                  img={images.hipThrust}
                  aspect="aspect-square"
                  sizes="(max-width: 1024px) 42vw, 22vw"
                  delay={0.25}
                />
              </div>
              <Reveal delay={0.4} className="absolute left-4 top-4 flex items-center gap-2 border border-white/20 bg-ink/60 px-3 py-1.5 backdrop-blur-sm sm:left-5 sm:top-5">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
                <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-fg sm:text-[9px]">
                  Inside / Tadepalle
                </span>
              </Reveal>
              <a
                href="/about"
                className="absolute bottom-4 left-4 hidden items-center gap-2 bg-ink/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-2 backdrop-blur-sm transition-colors hover:text-accent sm:flex"
              >
                Our story
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
