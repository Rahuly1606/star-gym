import { Quote } from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";
import { cn } from "@/lib/utils";

export type TestimonialData = {
  quote: string;
  author: string;
  /** e.g. "Google review · March 2026" */
  meta: string;
  rating?: number;
  /** Renders a clearly-labelled awaiting-data state. */
  placeholder?: boolean;
};

/**
 * Reusable review card. Real reviews can be added to `data/testimonials.ts`
 * (create the file) and rendered without touching this component.
 */
export function Testimonial({
  quote,
  author,
  meta,
  rating,
  placeholder = false,
  className,
}: TestimonialData & { className?: string }) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col border border-line bg-ink p-6 sm:p-8",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Quote className="h-7 w-7 text-accent" strokeWidth={1.25} aria-hidden />
        {placeholder ? (
          <span className="border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.22em] text-fg-muted">
            Awaiting verified reviews
          </span>
        ) : (
          rating !== undefined && <StarRating score={rating} />
        )}
      </div>

      <blockquote className="mt-6 flex-1">
        <p className="text-[15px] leading-relaxed text-fg sm:text-base">{quote}</p>
      </blockquote>

      <figcaption className="mt-6 border-t border-line pt-4">
        <p className="text-[13px] font-medium text-fg">{author}</p>
        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">
          {meta}
        </p>
      </figcaption>
    </figure>
  );
}
