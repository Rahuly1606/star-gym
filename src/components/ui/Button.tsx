import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: "right" | "up-right" | false;
  className?: string;
  /** External links open in a new tab automatically. */
  external?: boolean;
};

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps & {
  href?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group relative inline-flex select-none items-center justify-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-ink hover:bg-accent-hover px-7",
  outline: "border border-strong text-fg px-7 hover:border-accent hover:text-accent",
  ghost: "text-fg-2 hover:text-fg px-0",
};

const sizes: Record<Size, string> = {
  sm: "h-9 text-[10px]",
  md: "h-12 text-[11px]",
  lg: "h-14 text-[11px] px-9",
};

function Inner({ children, arrow }: { children: ReactNode; arrow: CommonProps["arrow"] }) {
  return (
    <>
      <span className="relative z-[1]">{children}</span>
      {arrow === "right" && (
        <ArrowRight
          aria-hidden
          className="relative z-[1] h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      )}
      {arrow === "up-right" && (
        <ArrowUpRight
          aria-hidden
          className="relative z-[1] h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );
}

export function Button(props: ButtonProps) {
  const { children, variant = "primary", size = "md", arrow = false, className } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const {
      href,
      external,
      onClick,
      className: _className,
      variant: _variant,
      size: _size,
      arrow: _arrow,
      children: _children,
      ...rest
    } = props;
    const isExternal = external ?? /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          <Inner arrow={arrow}>{children}</Inner>
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <Inner arrow={arrow}>{children}</Inner>
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    arrow: _a,
    className: _c,
    children: _ch,
    external: _e,
    ...buttonRest
  } = props as ButtonAsButton & { external?: boolean };
  return (
    <button className={classes} {...buttonRest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
