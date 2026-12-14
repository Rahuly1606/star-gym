"use client";

import { useState } from "react";
import { FAQCategory } from "@/data/faqs";
import type { FAQItem } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { cn } from "@/lib/utils";

type FAQProps = {
  items: FAQItem[];
  categories?: FAQCategory[];
  /** Show category filter pills. */
  filterable?: boolean;
  defaultOpenId?: string | null;
  className?: string;
};

export function FAQ({
  items,
  categories,
  filterable = false,
  defaultOpenId = null,
  className,
}: FAQProps) {
  const [active, setActive] = useState<FAQCategory | "All">("All");

  const filtered = active === "All" ? items : items.filter((i) => i.category === active);
  const pills: (FAQCategory | "All")[] = ["All", ...(categories ?? [])];

  return (
    <div className={className}>
      {filterable && (
        <div role="tablist" aria-label="FAQ categories" className="mb-10 flex flex-wrap gap-2">
          {pills.map((pill) => {
            const isActive = active === pill;
            return (
              <button
                key={pill}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(pill)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300",
                  isActive
                    ? "border-accent bg-accent text-ink"
                    : "border-line text-fg-2 hover:border-strong hover:text-fg",
                )}
              >
                {pill}
              </button>
            );
          })}
        </div>
      )}

      <Accordion
        key={active}
        items={filtered.map(({ id, question, answer, links }) => ({
          id,
          question,
          answer,
          links,
        }))}
        defaultOpenId={defaultOpenId}
      />
    </div>
  );
}
