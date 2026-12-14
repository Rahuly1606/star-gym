"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { images } from "@/data/images";

const letters = "STARS".split("");

export function Hero() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Start the timeline once the branded preloader has finished.
  useEffect(() => {
    if (reduce) {
      setReady(true);
      return;
    }
    if (document.documentElement.dataset.loaded === "true") {
      setReady(true);
      return;
    }
    const onLoaded = () => setReady(true);
    window.addEventListener("stars:loaded", onLoaded);
    const fallback = window.setTimeout(() => setReady(true), 2800);
    return () => {
      window.removeEventListener("stars:loaded", onLoaded);
      window.clearTimeout(fallback);
    };
  }, [reduce]);

  // Subtle parallax: type drifts slower than the image as you scroll away.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const typeY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const state = ready ? "visible" : "hidden";
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      ref={heroRef}
      className="noise relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
      aria-label="STARS GYM introduction"
    >
      <div className="container-x flex flex-1 flex-col pb-8 pt-[104px] sm:pt-[112px] lg:pb-10">
        {/* Top meta row */}
        <div className="grid grid-cols-12 items-start gap-x-5 gap-y-10">
          <motion.div
            className="col-span-12 flex items-center gap-3 pt-2 sm:col-span-7 lg:col-span-4"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.15, ease }}
          >
            <span className="h-[6px] w-[6px] shrink-0 bg-accent" aria-hidden />
            <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.28em] text-fg-2 sm:text-[10px]">
              Fitness centre
              <span className="mx-2 text-fg-muted">/</span>
              Tadepalle, AP
            </p>
          </motion.div>

          <motion.div
            className="hidden justify-center pt-2 lg:col-span-4 lg:flex"
            initial={reduce ? false : { opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className="text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.3em] text-fg-muted">
              Strength
              <span className="mx-2 text-accent">·</span>
              Discipline
              <span className="mx-2 text-accent">·</span>
              Confidence
            </p>
          </motion.div>

          {/* Cinematic image — upper right */}
          <motion.div
            className="col-span-12 mt-4 flex justify-end sm:col-span-5 sm:mt-0 lg:col-span-4"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
            animate={ready ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" } : undefined}
            transition={{ duration: 1.15, delay: 0.35, ease }}
            style={{ y: reduce ? 0 : imageY }}
          >
            <div className="w-[68vw] max-w-[280px] sm:w-full lg:max-w-[360px]">
              <motion.div
                className="img-shell relative aspect-[5/4] w-full"
                initial={reduce ? false : { scale: 1.14 }}
                animate={ready ? { scale: 1 } : undefined}
                transition={{ duration: 1.8, delay: 0.35, ease }}
              >
                <Image
                  src={images.heroFeature.src}
                  alt={images.heroFeature.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 56vw, 360px"
                  quality={85}
                  className="object-cover"
                  style={{ objectPosition: images.heroFeature.position }}
                />
                <span className="absolute left-3 top-3 flex items-center gap-1.5 bg-ink/70 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-fg backdrop-blur-sm">
                  <Star className="h-2.5 w-2.5 fill-accent text-accent" aria-hidden />
                  {site.rating.score}
                </span>
              </motion.div>
              <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-2.5">
                <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-fg-muted sm:text-[9px]">
                  Inside STARS GYM
                </span>
                <span className="hidden font-mono text-[8px] uppercase tracking-[0.24em] text-fg-muted sm:block sm:text-[9px]">
                  Tadepalle / AP
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Oversized headline */}
        <motion.div className="mt-auto pt-14 sm:pt-16 lg:pt-10" style={{ y: reduce ? 0 : typeY, opacity: reduce ? 1 : fade }}>
          <h1 className="sr-only">
            {site.wordmark} — Built to be stronger. {site.description}
          </h1>
          <div className="flex select-none items-end justify-between" aria-hidden="true">
            <div className="display flex text-[26vw] leading-[0.8] tracking-[-0.055em] text-accent sm:text-[25vw] lg:text-[26vw] xl:text-[clamp(10rem,24vw,26rem)]">
              {letters.map((letter, i) => (
                <span key={`${letter}-${i}`} className="inline-block overflow-hidden pb-[0.03em]">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={reduce ? false : { y: "112%" }}
                    animate={ready ? { y: "0%" } : undefined}
                    transition={{ duration: 1.05, delay: 0.5 + i * 0.07, ease }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.span
              className="mb-[1.5vw] hidden font-mono text-[10px] uppercase tracking-[0.3em] text-fg-muted xl:block"
              initial={reduce ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, delay: 1.25 }}
            >
              (01)
            </motion.span>
          </div>

          {/* Baseline row */}
          <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-line pt-7 sm:mt-9 lg:mt-8 lg:grid-cols-12 lg:items-start">
            <motion.div
              className="lg:col-span-7"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 1.05, ease }}
            >
              <h2 className="display text-[clamp(2.1rem,4.6vw,4.6rem)] text-fg">
                Built to be
                <br />
                <span className="text-outline">stronger.</span>
              </h2>
            </motion.div>

            <motion.div
              className="flex flex-col items-start gap-7 lg:col-span-5 lg:items-end lg:pl-8 lg:pr-14"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 1.2, ease }}
            >
              <p className="max-w-sm text-[14px] leading-relaxed text-fg-2 sm:text-[15px] lg:text-right">
                Push beyond your limits. Build strength, discipline and confidence
                at STARS GYM, Tadepalle.
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button href="/programs" arrow="right">
                  Explore Programs
                </Button>
                <Button href="/membership#plans" variant="outline">
                  Join STARS GYM
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom meta strip */}
        <motion.div
          className="mt-9 flex items-center justify-between border-t border-line pt-4 lg:mt-8"
          initial={reduce ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <Link
            href="/#credibility"
            className="group flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em] text-fg-muted transition-colors hover:text-accent"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent">
              <ArrowDown className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.5} aria-hidden />
            </span>
            Scroll
          </Link>
          <p className="hidden font-mono text-[9px] uppercase tracking-[0.28em] text-fg-muted sm:block">
            Mon–Sat · 6–11 AM / 4–9 PM
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-fg-muted">
            {site.address.region}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
