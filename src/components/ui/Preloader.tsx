"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";

/**
 * Branded preloader — shown on initial load. It reveals the wordmark,
 * sweeps a hairline progress rule, then clips away and fires `stars:loaded`
 * so the hero timeline can begin in sync.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const finish = () => {
      setVisible(false);
      document.documentElement.dataset.loaded = "true";
      window.dispatchEvent(new Event("stars:loaded"));
    };

    if (reduce) {
      const t = window.setTimeout(finish, 150);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(finish, 1900);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: [0.87, 0, 0.13, 1] }}
          aria-hidden="true"
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex items-baseline gap-3"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
            >
              {site.wordmark.split("").map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className="display text-[clamp(2.6rem,7vw,5rem)] text-fg"
                  variants={{
                    hidden: { y: "110%" },
                    visible: { y: "0%", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                className="font-mono text-[11px] uppercase tracking-[0.4em] text-accent"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { delay: 0.5, duration: 0.4 } },
                }}
              >
                {site.wordmarkSuffix}
              </motion.span>
            </motion.div>
          </div>

          <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1], delay: 0.15 }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          <motion.p
            className="mt-6 font-mono text-[9px] uppercase tracking-[0.35em] text-fg-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            Tadepalle · Andhra Pradesh
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
