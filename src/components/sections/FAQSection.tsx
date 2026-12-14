import { Phone } from "lucide-react";
import { FAQ } from "@/components/ui/FAQ";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { faqCategories, faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/utils";

export function FAQSection() {
  return (
    <section id="faq" className="section-pad scroll-mt-24 border-t border-line bg-ink-2">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + contact card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-accent" aria-hidden />
                <span className="eyebrow-accent">11 — FAQ</span>
              </Reveal>
              <SplitText
                as="h2"
                text="Have any questions?"
                accentWordIndex={2}
                className="display text-[clamp(2.5rem,4.8vw,4.8rem)] text-fg"
              />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-fg-2">
                  Straight answers about membership, training and finding us — drawn only
                  from confirmed STARS GYM information.
                </p>
              </Reveal>

              <Reveal delay={0.22} className="mt-9 border border-line bg-ink p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
                  Still unsure? Ask directly
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-fg-2">
                  The fastest way to a real answer is a call or a WhatsApp message.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={telHref}
                    className="flex h-11 items-center justify-center gap-2.5 border border-strong font-mono text-[10px] uppercase tracking-[0.22em] text-fg transition-colors hover:border-accent hover:text-accent"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    {site.phone.display}
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2.5 bg-accent font-mono text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-accent-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: accordion with categories */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <FAQ
                items={faqs}
                categories={faqCategories}
                filterable
                defaultOpenId="plans"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
