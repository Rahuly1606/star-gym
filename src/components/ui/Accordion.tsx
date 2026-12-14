"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionEntry = {
  id: string;
  question: string;
  answer: string;
  links?: { label: string; href: string; external?: boolean }[];
};

type AccordionProps = {
  items: AccordionEntry[];
  /** id of the item open initially. */
  defaultOpenId?: string | null;
  className?: string;
};

/**
 * Accessible accordion: real buttons, aria-expanded/controls, keyboard native.
 * Height animation uses AnimatePresence with a measured auto height.
 */
export function Accordion({ items, defaultOpenId = null, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const baseId = useId();
  const reduce = useReducedMotion();

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <div key={item.id} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 sm:py-7",
                  isOpen ? "text-fg" : "text-fg hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "text-base font-medium tracking-[-0.01em] transition-colors duration-300 sm:text-lg",
                    isOpen && "text-accent",
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo",
                    isOpen
                      ? "rotate-45 border-accent bg-accent text-ink"
                      : "border-line text-fg-2 group-hover:border-strong group-hover:text-fg",
                  )}
                  aria-hidden
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-8 pr-12">
                    <p className="text-[15px] leading-relaxed text-fg-2">{item.answer}</p>
                    {item.links && item.links.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                        {item.links.map((link) =>
                          link.external ? (
                            <a
                              key={link.href + link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
                            >
                              {link.label} ↗
                            </a>
                          ) : (
                            <Link
                              key={link.href + link.label}
                              href={link.href}
                              className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
                            >
                              {link.label} →
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
