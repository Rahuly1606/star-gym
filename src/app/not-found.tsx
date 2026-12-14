import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-5 pt-24 text-center">
      <span
        className="pointer-events-none absolute select-none font-mono text-[clamp(12rem,40vw,34rem)] font-bold leading-none tracking-tighter text-white/[0.035]"
        aria-hidden
      >
        404
      </span>
      <p className="eyebrow-accent relative">Page not found</p>
      <h1 className="display relative mt-6 text-[clamp(2.6rem,7vw,7rem)] text-fg">
        Wrong turn.
      </h1>
      <p className="relative mt-5 max-w-sm text-[14px] leading-relaxed text-fg-2">
        The page you are looking for does not exist — but the training floor is right this way.
      </p>
      <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
        <Button href="/" arrow="right">
          Back to home
        </Button>
        <Button href="/programs" variant="outline">
          Explore programs
        </Button>
      </div>
      <Link
        href="/contact"
        className="relative mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-muted transition-colors hover:text-accent"
      >
        Or contact {site.name} <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
      </Link>
    </section>
  );
}
