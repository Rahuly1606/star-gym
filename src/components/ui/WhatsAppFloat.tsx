"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/utils";

/**
 * Floating WhatsApp shortcut — appears once the visitor starts scrolling,
 * so it never covers the hero composition or first-screen CTAs.
 */
export function WhatsAppFloat() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with STARS GYM on WhatsApp"
          className="group fixed bottom-4 right-4 z-[60] flex items-center gap-0 sm:bottom-6 sm:right-6"
          initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-sm border border-line bg-ink-elevated px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-2 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:block">
            Chat on WhatsApp
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink-elevated/95 text-[#25D366] shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink sm:h-14 sm:w-14">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
