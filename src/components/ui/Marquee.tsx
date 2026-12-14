import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type MarqueeProps = {
  items?: string[];
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
  separator?: string;
};

/**
 * CSS-only infinite marquee. Content is duplicated once and the track
 * translates -50%, giving a seamless loop with zero JavaScript.
 */
export function Marquee({
  items = [
    "Train hard",
    "Stay consistent",
    "Become stronger",
    "Tadepalle · Andhra Pradesh",
    site.rating.score + "★ Google rating",
  ],
  className,
  duration = 30,
  separator = "✦",
}: MarqueeProps) {
  const row = (ariaHidden: boolean) => (
    <div
      className="flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-accent" aria-hidden>
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee items-center will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: `${duration}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
