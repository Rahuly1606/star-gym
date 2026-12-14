import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  score,
  className,
  starClassName,
}: {
  score: number;
  className?: string;
  starClassName?: string;
}) {
  const full = Math.round(score);
  return (
    <span
      className={cn("inline-flex items-center gap-1", className)}
      role="img"
      aria-label={`${score} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "h-3.5 w-3.5",
            i < full ? "fill-accent text-accent" : "fill-transparent text-fg-muted",
            starClassName,
          )}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}
