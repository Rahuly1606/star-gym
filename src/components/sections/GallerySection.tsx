"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { gallery, galleryNote } from "@/data/gallery";
import { cn } from "@/lib/utils";

const aspect: Record<string, string> = {
  wide: "aspect-[16/10]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  tall: "aspect-[3/4.7]",
};

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-pad scroll-mt-24 border-t border-line bg-ink-2">
      <div className="container-x">
        <SectionHeading
          eyebrow="09 — Inside the gym"
          title="Inside STARS GYM."
          accentWordIndex={1}
          description="The atmosphere of the floor — light, steel and effort. Photography is illustrative until official STARS GYM photos are supplied."
        />

        <div className="mt-14 columns-2 gap-3 sm:gap-4 lg:mt-20 lg:columns-3">
          {gallery.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 3) * 0.06}
              y={20}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open image: ${item.caption}`}
                className="group relative block w-full overflow-hidden bg-ink-card"
              >
                <div className={cn("relative w-full overflow-hidden", aspect[item.span])}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    quality={78}
                    className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.06]"
                    style={item.position ? { objectPosition: item.position } : undefined}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-white">
                      {item.caption}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-white">
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
          {galleryNote}
        </p>
      </div>

      <Lightbox
        items={gallery}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
