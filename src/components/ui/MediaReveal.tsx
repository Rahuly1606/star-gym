"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Img } from "@/data/images";

type MediaRevealProps = {
  img: Img;
  className?: string;
  /** Wrapper aspect, e.g. "aspect-[4/5]". Defaults to 4:5 portrait. */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** Subtle scale-up on hover (for cards). */
  hover?: boolean;
  /** Clip-path + inner scale reveal on enter. */
  reveal?: boolean;
  delay?: number;
  quality?: number;
  imgClassName?: string;
};

/**
 * Image shell with a cinematic mask reveal: the frame clips open while the
 * photograph settles from a slight zoom. Hover adds a restrained scale.
 */
export function MediaReveal({
  img,
  className,
  aspect = "aspect-[4/5]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw",
  priority = false,
  hover = false,
  reveal = true,
  delay = 0,
  quality = 82,
  imgClassName,
}: MediaRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      className={cn("img-shell group relative", aspect, className)}
      initial={reveal && !reduce ? "hidden" : "visible"}
      whileInView="visible"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={{
        hidden: {},
        visible: {},
      }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: reduce ? {} : { clipPath: "inset(12% 12% 12% 12%)" },
          visible: {
            clipPath: "inset(0% 0% 0% 0%)",
            transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] },
          },
        }}
      >
        <motion.div
          className={cn("absolute inset-0", hover && "transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.045]")}
          variants={{
            hidden: reduce ? {} : { scale: 1.18 },
            visible: {
              scale: 1,
              transition: { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            className={cn("object-cover", imgClassName)}
            style={img.position ? { objectPosition: img.position } : undefined}
          />
        </motion.div>
      </motion.div>
    </motion.figure>
  );
}
