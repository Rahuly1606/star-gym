import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { Testimonial } from "@/components/ui/Testimonial";
import { site } from "@/data/site";

export function ReviewsSection() {
  return (
    <section className="section-pad border-t border-line bg-ink">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="10 — Google reviews"
              title="Real people. Real commitment."
              accentWordIndex={3}
              size="lg"
              titleClassName="max-w-xl"
              description="4.9 out of 5 across 713 Google reviews — the clearest signal of what training at STARS GYM is really like."
            />

            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-end gap-x-8 gap-y-6">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="display text-[clamp(4rem,8vw,7rem)] leading-none text-accent">
                    {site.rating.score}
                  </span>
                  <div className="pb-1">
                    <StarRating score={site.rating.score} starClassName="h-4 w-4" />
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
                      713 Google reviews
                    </p>
                  </div>
                </div>
              </div>
              <Button
                href={site.socials.googleReviews}
                external
                variant="outline"
                arrow="up-right"
              >
                View Google reviews
              </Button>
            </Reveal>

            <Reveal delay={0.3} className="mt-8 max-w-md border-l border-line pl-5">
              <p className="text-[12px] leading-relaxed text-fg-muted">
                Ratings are maintained by Google. This website never invents testimonials,
                reviewer names or profile pictures — only verified reviews will be featured.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <Reveal delay={0.15}>
              <Testimonial
                placeholder
                quote="Customer reviews will be showcased here once selected and verified from Google. Until then, every one of the 713 reviews can be read directly on the STARS GYM Google listing."
                author="STARS GYM on Google"
                meta="Tadepalle, Andhra Pradesh"
              />
            </Reveal>

            <Reveal delay={0.2} className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {[
                { label: "Verified on Google", copy: "Only genuine Google reviews will appear." },
                { label: "Never edited", copy: "Quotes are reproduced exactly as written." },
                { label: "No invented reviews", copy: "No names, photos or words are fabricated." },
              ].map((policy) => (
                <div key={policy.label} className="bg-ink p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-accent">
                    {policy.label}
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-fg-muted">{policy.copy}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.25} className="flex items-center justify-between border border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-elevated font-bold text-fg" aria-hidden>
                  G
                </span>
                <div>
                  <p className="text-[12px] font-medium text-fg">Read reviews on Google</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-muted">
                    Opens the STARS GYM listing
                  </p>
                </div>
              </div>
              <a
                href={site.socials.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open STARS GYM on Google"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
