"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import type { Img } from "@/data/images";

type ParallaxSectionProps = {
  img: Img;
  children: ReactNode;
  className?: string;
  /** Percentage of vertical drift for the background (subtle: 8–14). */
  drift?: number;
  overlay?: string;
};

/**
 * Full-bleed section whose background photograph drifts against scroll,
 * driven by GSAP ScrollTrigger. Motion is disabled for reduced-motion users.
 */
export function ParallaxSection({
  img,
  children,
  className,
  drift = 10,
  overlay = "bg-gradient-to-b from-black/80 via-black/60 to-black/90",
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { yPercent: -drift / 2 },
        {
          yPercent: drift / 2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [drift]);

  return (
    <section ref={sectionRef} className={cn("relative overflow-hidden", className)}>
      <div ref={mediaRef} className="absolute inset-0 scale-[1.12] will-change-transform">
        <Image
          src={img.src}
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover"
          style={img.position ? { objectPosition: img.position } : undefined}
          aria-hidden
        />
      </div>
      <div className={cn("absolute inset-0", overlay)} aria-hidden />
      <div className="relative">{children}</div>
    </section>
  );
}
