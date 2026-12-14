"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trainers, trainerSlotLabel } from "@/data/trainers";
import { cn } from "@/lib/utils";

/**
 * Interactive instructor roster. Displayed profiles are clearly-labelled
 * editable slots — no fictional staff are presented as real employees.
 */
export function TrainerShowcase({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const trainer = trainers[index];
  const reduce = useReducedMotion();

  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-14", className)}>
      {/* Portrait stage */}
      <div className="lg:col-span-7">
        <div className="img-shell relative aspect-[4/4.5] sm:aspect-[4/3.9]">
          {trainers.map((t, i) => (
            <motion.div
              key={t.id}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : reduce ? 1 : 1.05 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden={i !== index}
            >
              <Image
                src={t.image.src}
                alt={t.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                quality={80}
                className="object-cover grayscale-[35%]"
                style={{ objectPosition: t.image.position }}
              />
            </motion.div>
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/25" />

          <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/20 bg-ink/60 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg">
              Instructor slot {trainer.slot} / {String(trainers.length).padStart(2, "0")}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={trainer.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent">
                  {trainer.name ?? "Profile pending"}
                </p>
                <p className="display mt-2 text-[clamp(1.8rem,3.4vw,3rem)] text-white">
                  {trainerSlotLabel(trainer)}
                </p>
                <p className="mt-2 text-[12px] text-fg-2">{trainer.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Selector + details */}
      <div className="flex flex-col lg:col-span-5">
        <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Instructor profiles">
          {trainers.map((t, i) => {
            const isActive = i === index;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                className={cn(
                  "group flex items-center gap-3 border p-3 text-left transition-all duration-300",
                  isActive
                    ? "border-accent bg-accent/10"
                    : "border-line hover:border-strong",
                )}
              >
                <span className="img-shell relative h-12 w-10 shrink-0">
                  <Image
                    src={t.image.src}
                    alt=""
                    fill
                    sizes="40px"
                    className={cn(
                      "object-cover transition-all duration-500",
                      isActive ? "grayscale-0" : "grayscale group-hover:grayscale-0",
                    )}
                    aria-hidden
                  />
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block font-mono text-[10px] uppercase tracking-[0.16em]",
                      isActive ? "text-accent" : "text-fg",
                    )}
                  >
                    {trainerSlotLabel(t)}
                  </span>
                  <span className="mt-0.5 block truncate text-[10px] text-fg-muted">
                    Awaiting verified details
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={trainer.id}
            className="mt-8 flex-1"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="display text-xl text-fg">About this instructor</h3>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-fg-2">{trainer.bio}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {trainer.expertise.map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-fg-2"
                >
                  {tag}
                </span>
              ))}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                  Experience
                </dt>
                <dd className="mt-1 text-[13px] text-fg-2">To be confirmed</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                  Certifications
                </dt>
                <dd className="mt-1 text-[13px] text-fg-2">To be confirmed</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-start gap-3 border border-line bg-ink-card p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
          <p className="text-[11px] leading-relaxed text-fg-muted">
            Trainer profiles are clearly-labelled placeholders. Verified names, credentials and
            biographies will be added by STARS GYM — no fictional staff are presented as real.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button href="/trainers" variant="outline" arrow="up-right">
            Full team page
          </Button>
          <Button href="/contact?type=trainer" variant="ghost" arrow="right">
            Enquire about coaching
          </Button>
        </div>
      </div>
    </div>
  );
}
