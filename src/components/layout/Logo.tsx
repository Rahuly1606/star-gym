import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-8 w-8 place-items-center rounded-[3px] bg-accent text-ink transition-colors duration-300 group-hover:bg-accent-hover">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M12 1.8l2.6 7.1 7.6.2-6.1 4.5 2.3 7.2-6.4-4.1-6.4 4.1 2.3-7.2L1.8 9.1l7.6-.2L12 1.8z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="display text-[17px] tracking-[-0.03em] text-fg">
          {site.wordmark}
          <span className="text-accent">.</span>
        </span>
        <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.42em] text-fg-muted">
          {site.wordmarkSuffix}
        </span>
      </span>
    </Link>
  );
}
