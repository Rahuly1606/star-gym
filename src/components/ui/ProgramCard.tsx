import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/data/programs";
import { cn } from "@/lib/utils";

type ProgramCardProps = {
  program: Program;
  /** Outer sizing/aspect classes, e.g. "lg:col-span-7". */
  className?: string;
  /** Image aspect classes, e.g. "aspect-[16/11]". */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  compact?: boolean;
};

export function ProgramCard({
  program,
  className,
  aspect = "aspect-[4/5]",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw",
  priority = false,
  compact = false,
}: ProgramCardProps) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className={cn("group relative block focus-visible:outline-none", className)}
      aria-label={`Explore ${program.name}`}
    >
      <div className={cn("img-shell relative w-full overflow-hidden", aspect)}>
        <Image
          src={program.image.src}
          alt={program.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={80}
          className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.06]"
          style={program.image.position ? { objectPosition: program.image.position } : undefined}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 transition-colors duration-500 group-hover:from-black/90 group-hover:via-black/20" />

        {/* Meta */}
        <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.22em] text-fg-2">
          {program.index} <span className="text-fg-muted">/ 06</span>
        </span>
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-ink/20 text-white backdrop-blur-sm transition-all duration-500 ease-out-expo group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.5}
            aria-hidden
          />
        </span>

        {/* Bottom */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
            {program.tagline}
          </p>
          <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)] text-white transition-colors duration-300 group-hover:text-accent">
            {program.name}
          </h3>
          {!compact && (
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-fg-2 opacity-100 transition-all duration-500 sm:opacity-0 sm:translate-y-2 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
              {program.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
