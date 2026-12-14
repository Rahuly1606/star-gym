"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";

export function ProgramsShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = programs[active];

  const go = (dir: 1 | -1) =>
    setActive((prev) => (prev + dir + programs.length) % programs.length);

  return (
    <section id="programs" className="section-pad relative scroll-mt-24 overflow-hidden bg-ink">
      <div className="container-x">
        <SectionHeading
          eyebrow="03 — Our programs"
          title="Find your strength."
          accentWordIndex={2}
          description="Six training focuses — one goal: making you stronger. Explore each focus and find the one that fits where you are right now."
          link={{ label: "All programs", href: "/programs" }}
        />

        {/* Desktop interactive showcase */}
        <div className="mt-14 hidden gap-10 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left: selectable list */}
          <div className="lg:col-span-4">
            <ul className="border-t border-line" role="tablist" aria-label="Training focuses" aria-orientation="vertical">
              {programs.map((program, i) => {
                const isActive = i === active;
                return (
                  <li key={program.slug} className="border-b border-line">
                    <button
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="program-stage"
                      id={`program-tab-${program.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group flex w-full items-center justify-between gap-4 py-[18px] text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "font-mono text-[10px] tracking-[0.18em] transition-colors duration-300",
                            isActive ? "text-accent" : "text-fg-muted",
                          )}
                        >
                          {program.index}
                        </span>
                        <span
                          className={cn(
                            "display text-[1.35rem] leading-none tracking-[-0.02em] transition-all duration-500 ease-out-expo xl:text-[1.55rem]",
                            isActive
                              ? "translate-x-1 text-accent"
                              : "text-fg-2 group-hover:text-fg",
                          )}
                        >
                          {program.name}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 transition-all duration-300",
                          isActive
                            ? "text-accent opacity-100"
                            : "text-fg-muted opacity-0 group-hover:opacity-100",
                        )}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 max-w-xs text-[11px] leading-relaxed text-fg-muted">
              Proposed training focuses. Session formats and availability are confirmed
              by the STARS GYM team at enquiry.
            </p>
          </div>

          {/* Right: stage */}
          <div className="lg:col-span-8">
            <div
              id="program-stage"
              role="tabpanel"
              aria-labelledby={`program-tab-${current.slug}`}
              className="group relative aspect-[16/11] overflow-hidden bg-ink-card"
            >
              {/* Crossfading image stack */}
              {programs.map((program, i) => (
                <motion.div
                  key={program.slug}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: i === active ? 1 : 0,
                    scale: i === active ? 1 : reduce ? 1 : 1.06,
                  }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden={i !== active}
                >
                  <Image
                    src={program.image.src}
                    alt={program.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    quality={82}
                    className="object-cover"
                    style={{ objectPosition: program.image.position }}
                  />
                </motion.div>
              ))}

              {/* Overlays */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
              <div className="absolute left-5 top-5 flex items-center gap-2 bg-ink/60 px-3 py-1.5 backdrop-blur-sm sm:left-6 sm:top-6">
                <span className="h-1.5 w-1.5 animate-pulse bg-accent" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg">
                  STARS GYM / Training focus
                </span>
              </div>
              <span className="absolute right-5 top-5 font-mono text-[11px] tracking-[0.2em] text-fg-2 sm:right-6 sm:top-6">
                {current.index} <span className="text-fg-muted">/ 06</span>
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.slug}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.26em] text-accent">
                      {current.tagline}
                    </p>
                    <p className="display text-[clamp(1.6rem,2.6vw,2.6rem)] text-white">
                      {current.name}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous program"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-fg backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next program"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-fg backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-12 items-start gap-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.slug}
                  className="col-span-12 text-[15px] leading-relaxed text-fg-2 sm:col-span-8"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {current.description}
                </motion.p>
              </AnimatePresence>
              <div className="col-span-12 sm:col-span-4 sm:justify-self-end">
                <Button href={`/programs/${current.slug}`} variant="outline" arrow="right">
                  Explore program
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: swipeable cards */}
        <div className="mt-10 lg:hidden">
          <div
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="list"
            aria-label="Training focuses"
          >
            {programs.map((program) => (
              <Link
                key={program.slug}
                href={`/programs/${program.slug}`}
                role="listitem"
                className="group relative w-[78vw] max-w-[340px] shrink-0 snap-center"
              >
                <div className="img-shell relative aspect-[4/5]">
                  <Image
                    src={program.image.src}
                    alt={program.image.alt}
                    fill
                    sizes="78vw"
                    quality={80}
                    className="object-cover transition-transform duration-700 ease-out-expo group-active:scale-[1.02]"
                    style={{ objectPosition: program.image.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
                      {program.index} — {program.shortLabel}
                    </p>
                    <p className="display text-2xl text-white">{program.name}</p>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-fg-2">
                      {program.description}
                    </p>
                  </div>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="h-px flex-1 bg-line" />
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-fg-muted">
              Swipe to explore
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
