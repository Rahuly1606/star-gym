import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  /** Small numbered label, e.g. "02 — Our programs". */
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional right-hand link. */
  link?: { label: string; href: string };
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  accentWordIndex?: number;
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  align = "left",
  className,
  titleClassName,
  accentWordIndex,
  size = "lg",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        !centered && "lg:flex-row lg:items-end lg:justify-between",
        centered && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-4xl", centered && "flex flex-col items-center")}>
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="h-px w-8 bg-accent" aria-hidden />
          <span className="eyebrow-accent">{eyebrow}</span>
        </Reveal>
        <SplitText
          as="h2"
          text={title}
          accentWordIndex={accentWordIndex}
          className={cn(
            "display text-fg",
            size === "lg"
              ? "text-[clamp(2.6rem,6.2vw,6.2rem)]"
              : "text-[clamp(2.1rem,4.2vw,3.8rem)]",
            titleClassName,
          )}
        />
        {description && (
          <Reveal delay={0.15} className={cn("mt-7 max-w-xl", centered && "mx-auto")}>
            <p className="text-[15px] leading-relaxed text-fg-2 sm:text-base">{description}</p>
          </Reveal>
        )}
      </div>

      {link && (
        <Reveal delay={0.2} className="shrink-0">
          <Link
            href={link.href}
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-fg-2 transition-colors hover:text-accent"
          >
            <span className="link-underline">{link.label}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
