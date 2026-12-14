import { Star } from "lucide-react";
import { ParallaxSection } from "@/components/ui/ParallaxSection";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { directionsHref } from "@/lib/utils";

export function CTASection() {
  return (
    <ParallaxSection
      img={images.benchPress}
      overlay="bg-[linear-gradient(to_bottom,rgba(5,5,5,0.85),rgba(5,5,5,0.55)_35%,rgba(5,5,5,0.92))]"
      drift={12}
    >
      <div className="container-x flex flex-col items-center py-28 text-center sm:py-36 lg:py-44">
        <Reveal as="div" className="mb-7 flex items-center gap-3">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-fg-2">
            12 — Your move · {site.rating.score} rated
          </span>
        </Reveal>

        <SplitText
          as="h2"
          text="Your stronger self starts here."
          accentWordIndex={3}
          stagger={0.06}
          className="display max-w-5xl text-[clamp(2.7rem,7vw,7rem)] text-fg"
        />

        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-md text-[15px] leading-relaxed text-fg-2">
            Take the first step towards a stronger, healthier and more confident you.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button href="/membership#plans" size="lg" className="w-full sm:w-auto">
            Join XYZ GYM
          </Button>
          <Button
            href={directionsHref}
            external
            variant="outline"
            size="lg"
            arrow="up-right"
            className="w-full border-white/30 sm:w-auto"
          >
            Get directions
          </Button>
        </Reveal>

        <Reveal delay={0.4} className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
          <span>Mon–Fri · 5–11 AM / Sat–Sun 7–9 PM</span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden />
          <span>{site.phone.display}</span>
        </Reveal>
      </div>
    </ParallaxSection>
  );
}
