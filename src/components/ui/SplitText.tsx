"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fragment, type ElementType } from "react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  /** Render tag, e.g. h1/h2/p/span. */
  as?: ElementType;
  className?: string;
  /** Class applied to each word's masked wrapper. */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Play immediately instead of on scroll (e.g. hero). */
  immediate?: boolean;
  /**
   * Optional per-word highlight: index of word to render in accent colour.
   */
  accentWordIndex?: number;
};

/**
 * Word-by-word masked slide-up reveal for editorial headlines.
 * Words are split with non-breaking spaces so line breaks behave naturally.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  accentWordIndex,
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  const animationProps = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, margin: "-10% 0px" } };

  return (
    <Tag className={cn(className)} aria-label={text}>
      <motion.span
        className="inline"
        initial="hidden"
        {...animationProps}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } },
        }}
        aria-hidden="true"
      >
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className={cn("inline-block overflow-hidden pb-[0.08em] align-bottom", wordClassName)}>
              <motion.span
                className={cn(
                  "inline-block will-change-transform",
                  accentWordIndex === i && "text-accent",
                )}
                variants={{
                  hidden: reduce ? { y: "0%" } : { y: "115%" },
                  visible: {
                    y: "0%",
                    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
