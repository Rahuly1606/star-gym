import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { StartCTA } from "@/components/sections/StartCTA";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { directionsHref, telHref } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "STARS GYM is more than just a gym. A fitness centre in Tadepalle built on consistency, discipline, strength and confidence — beside Bank of Baroda on KLU Road.",
  path: "/about",
});

const principles = [
  {
    index: "01",
    title: "Train with intent",
    copy: "Every session should have a purpose. Not random effort — deliberate work towards a stronger body and a calmer mind.",
  },
  {
    index: "02",
    title: "Stay consistent",
    copy: "Progress is built from ordinary days done well, repeated. The habit matters more than any single workout.",
  },
  {
    index: "03",
    title: "Respect the process",
    copy: "Strength takes time. We believe in patience, correct form and showing up again — especially on the days it is hard.",
  },
];

const environment = [
  {
    title: "A floor built for focus",
    copy: "Light, steel and quiet effort. An environment where training is the only thing that happens.",
  },
  {
    title: "Shared effort",
    copy: "Training beside people who are also doing the work quietly changes what you believe you can do.",
  },
  {
    title: "Every starting point",
    copy: "Whether you are walking in for the first time or the thousandth, the floor meets you where you are.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-[104px] sm:pt-[112px] lg:pb-24">
        <span
          className="pointer-events-none absolute -right-10 top-32 select-none font-mono text-[clamp(8rem,22vw,22rem)] font-bold leading-none tracking-tighter text-white/[0.03]"
          aria-hidden
        >
          S
        </span>
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <div className="mt-12 grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Reveal className="mb-8 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">About STARS GYM</span>
              </Reveal>
              <h1 className="display text-[clamp(3.4rem,10.5vw,10.5rem)] leading-[0.82]">
                <SplitText as="span" text="About" className="block text-outline" immediate />
                <SplitText as="span" text="STARS." className="block text-accent" delay={0.15} immediate />
              </h1>
              <Reveal delay={0.35}>
                <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-fg-2 sm:text-base">
                  A fitness centre in Tadepalle, Andhra Pradesh — built around one simple
                  idea: show up, work hard, and become stronger than yesterday.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <MediaReveal
                img={images.interiorRacks}
                aspect="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 30vw"
                priority
              />
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
                  The floor / Tadepalle
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-2">
                  <Star className="h-3 w-3 fill-accent text-accent" aria-hidden />
                  {site.rating.score}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {[
              { value: site.rating.score, label: "Google rating" },
              { value: site.rating.reviews, label: "Google reviews" },
              { value: site.rating.daysOpen, label: "Days open weekly" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="flex items-baseline gap-3">
                <span className="display text-3xl text-accent sm:text-4xl">{stat.value}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
                  {stat.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Brand introduction ——— */}
      <section className="border-t border-line bg-ink-2">
        <div className="container-x grid gap-12 py-24 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:py-32">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">01 — The idea</span>
              </Reveal>
              <SplitText
                as="h2"
                text="More than just a gym."
                accentWordIndex={2}
                className="display text-[clamp(2.4rem,4.4vw,4.4rem)] text-fg"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[clamp(1.15rem,1.8vw,1.5rem)] leading-relaxed text-fg">
                At STARS GYM, fitness is about more than lifting weights. It is about
                building consistency, discipline, strength and confidence through every
                workout.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 text-[15px] leading-relaxed text-fg-2">
                Strength is a practice, not a moment. The people who get stronger are not the
                ones with the perfect plan — they are the ones who keep coming back. That is
                what this gym is built to support: an honest environment for consistent work.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 text-[15px] leading-relaxed text-fg-2">
                STARS GYM sits just off KLU Road in Tadepalle, behind D-Mart and beside Bank of
                Baroda — a short walk from KL University. It is a gym for students, professionals
                and locals who want one thing: to train properly and see it pay off.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <blockquote className="mt-9 border-l border-accent pl-6">
                <p className="display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight text-fg">
                  “Show up. Stay consistent. Become stronger.”
                </p>
                <footer className="mt-3 font-mono text-[9px] uppercase tracking-[0.26em] text-fg-muted">
                  The STARS GYM philosophy
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Wide image ——— */}
      <section className="bg-ink">
        <div className="container-x py-4">
          <MediaReveal
            img={images.interiorHall}
            aspect="aspect-[16/8] sm:aspect-[21/9]"
            sizes="100vw"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
              The STARS GYM environment
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
              Photography is illustrative
            </span>
          </div>
        </div>
      </section>

      {/* ——— Principles ——— */}
      <section className="section-pad border-t border-line bg-ink">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">02 — Philosophy</span>
              </Reveal>
              <SplitText
                as="h2"
                text="The way we train."
                accentWordIndex={3}
                className="display text-[clamp(2.5rem,5vw,5rem)] text-fg"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="max-w-sm text-[14px] leading-relaxed text-fg-2">
                Three principles shape everything that happens on the STARS GYM floor.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.index} delay={i * 0.1} className="group bg-ink p-7 transition-colors duration-500 hover:bg-ink-card sm:p-9">
                <span className="font-mono text-[10px] tracking-[0.22em] text-accent">{p.index}</span>
                <h3 className="display mt-8 text-2xl text-fg transition-colors duration-300 group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-2">{p.copy}</p>
                <span className="mt-8 block h-px w-full bg-line">
                  <span className="block h-px w-0 bg-accent transition-all duration-700 ease-out-expo group-hover:w-full" />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Training environment ——— */}
      <section className="section-pad border-t border-line bg-ink-2">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <MediaReveal img={images.ropeHands} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 46vw" />
            <Reveal delay={0.3} className="absolute -bottom-5 right-4 flex items-center gap-3 border border-line bg-ink px-4 py-3">
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-2">
                Rated {site.rating.score} by {site.rating.reviews} people
              </span>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">03 — Environment</span>
            </Reveal>
            <SplitText
              as="h2"
              text="Built for the work."
              className="display text-[clamp(2.4rem,4.6vw,4.6rem)] text-fg"
            />
            <div className="mt-9 space-y-0 border-t border-line">
              {environment.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08} className="border-b border-line py-6">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-fg-muted">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium text-fg sm:text-base">{item.title}</h3>
                      <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-fg-2 sm:text-[14px]">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.25} className="mt-9">
              <Button href="/programs" variant="outline" arrow="right">
                Explore the training
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Photography strip ——— */}
      <section className="border-t border-line bg-ink">
        <div className="container-x py-20 lg:py-24">
          <div className="flex items-end justify-between gap-6">
            <SplitText
              as="h2"
              text="Inside the gym."
              className="display text-[clamp(1.9rem,3.4vw,3.2rem)] text-fg"
            />
            <Link
              href="/#gallery"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-2 transition-colors hover:text-accent"
            >
              <span className="link-underline">Full gallery</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            <MediaReveal img={images.deadliftClose} aspect="aspect-[3/4]" sizes="33vw" hover className="col-span-1" />
            <MediaReveal img={images.pressDark} aspect="aspect-[3/4]" sizes="33vw" hover className="hidden sm:block" />
            <MediaReveal img={images.benchPress} aspect="aspect-[3/4]" sizes="33vw" hover />
          </div>
        </div>
      </section>

      {/* ——— Location & contact ——— */}
      <section className="section-pad border-t border-line bg-ink-2">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">04 — Find us</span>
            </Reveal>
            <SplitText
              as="h2"
              text="On KLU Road."
              className="display text-[clamp(2.4rem,4.6vw,4.6rem)] text-fg"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-fg-2">
                Behind D-Mart, beside Bank of Baroda — easy to reach from KL University and
                across Tadepalle.
              </p>
            </Reveal>
            <Reveal delay={0.22} className="mt-8">
              <Button href={directionsHref} external arrow="up-right">
                Get directions
              </Button>
            </Reveal>
          </div>

          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            <div className="bg-ink p-6 sm:p-7">
              <MapPin className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Address</p>
              <p className="mt-2 text-[13px] leading-relaxed text-fg-2">{site.address.full}</p>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent hover:underline">
                Contact page <ArrowUpRight className="h-3 w-3" strokeWidth={2} aria-hidden />
              </Link>
            </div>
            <div className="bg-ink p-6 sm:p-7">
              <Clock className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Hours</p>
              <div className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-fg-2">
                <p>Mon–Sat: 6:00–11:00 AM</p>
                <p>Mon–Sat: 4:00–9:00 PM</p>
                <p className="text-fg-muted">Sunday: timings not published — please call</p>
              </div>
            </div>
            <div className="bg-ink p-6 sm:p-7">
              <Phone className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Phone</p>
              <a href={telHref} className="mt-2 block text-[13px] text-fg-2 transition-colors hover:text-accent">
                {site.phone.display}
              </a>
            </div>
            <div className="bg-ink p-6 sm:p-7">
              <Instagram className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">Follow</p>
              <div className="mt-2 flex flex-col gap-1.5 text-[13px]">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-fg-2 transition-colors hover:text-accent">
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden /> Instagram
                </a>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-fg-2 transition-colors hover:text-accent">
                  <Facebook className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden /> Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StartCTA eyebrow="Join the floor" />
    </>
  );
}
