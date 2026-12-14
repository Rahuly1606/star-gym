import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/utils";

type StartCTAProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  accentWordIndex?: number;
  className?: string;
};

/** Compact closing CTA used across inner pages. */
export function StartCTA({
  eyebrow = "Start now",
  title = "Your stronger self starts here.",
  description = "Take the first step towards a stronger, healthier and more confident you.",
  accentWordIndex = 3,
  className,
}: StartCTAProps) {
  return (
    <section className={`relative overflow-hidden border-t border-line bg-ink ${className ?? ""}`}>
      <span
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-mono text-[clamp(6rem,16vw,16rem)] font-bold uppercase leading-none tracking-tighter text-white/[0.04]"
        aria-hidden
      >
        STARS
      </span>
      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span className="eyebrow-accent">{eyebrow}</span>
            </Reveal>
            <SplitText
              as="h2"
              text={title}
              accentWordIndex={accentWordIndex}
              className="display max-w-3xl text-[clamp(2.4rem,5.4vw,5.4rem)] text-fg"
            />
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-fg-2">{description}</p>
            </Reveal>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <Reveal delay={0.24} className="flex w-full flex-col gap-3 sm:flex-row lg:justify-end">
              <Button href="/membership#plans" className="flex-1 sm:flex-none">
                Join STARS GYM
              </Button>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 flex-1 items-center justify-center gap-2.5 border border-strong px-6 font-mono text-[11px] uppercase tracking-[0.22em] text-fg transition-colors hover:border-accent hover:text-accent sm:flex-none"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </Reveal>
            <Reveal delay={0.3}>
              <a
                href={telHref}
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-muted transition-colors hover:text-accent"
              >
                Or call {site.phone.display}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
