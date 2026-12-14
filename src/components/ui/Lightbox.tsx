"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Img } from "@/data/images";

export type LightboxItem = Img & { id: string; caption?: string };

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

/**
 * Fullscreen gallery lightbox with keyboard support:
 * Escape closes, ArrowLeft/ArrowRight navigate, click outside closes.
 */
export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  // Keyboard controls
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose, goPrev, goNext]);

  // Scroll lock + focus management
  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      lastFocused.current?.focus?.();
    };
  }, [open]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#030303]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Image gallery — ${item.caption ?? "photograph"}`}
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-fg-2">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-strong text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Image */}
          <motion.div
            key={item.id}
            className="relative h-[74vh] w-[92vw] max-w-6xl sm:h-[80vh]"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="92vw"
              quality={88}
              className="object-contain"
            />
          </motion.div>

          {/* Caption */}
          {item.caption && (
            <div className="absolute inset-x-0 bottom-20 flex justify-center px-6 sm:bottom-24">
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.25em] text-fg-2">
                {item.caption}
              </p>
            </div>
          )}

          {/* Prev / next */}
          <div
            className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-4 sm:bottom-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
