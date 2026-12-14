"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navItems, site } from "@/data/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Solid background after scrolling past the very top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll + Escape to close while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus?.();
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80]">
        {/* Announcement bar collapses away on scroll */}
        <AnimatePresence initial={false}>
          {!scrolled && (
            <motion.div
              initial={false}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <AnnouncementBar />
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={cn(
            "transition-all duration-500 ease-out-expo",
            scrolled
              ? "border-b border-line bg-ink/85 backdrop-blur-md"
              : "border-b border-transparent bg-transparent",
          )}
        >
          <div className="container-x flex h-[64px] items-center justify-between gap-6 lg:h-[72px]">
            <Logo />

            {/* Desktop navigation */}
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "link-underline font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 xl:text-[11px]",
                    isActive(item.href)
                      ? "text-accent"
                      : "text-fg-2 hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href={telHref}
                className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-2 transition-colors hover:text-accent xl:flex"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                {site.phone.display}
              </a>
              <span className="hidden h-4 w-px bg-line xl:block" aria-hidden />
              <Button
                href="/membership#plans"
                size="sm"
                variant="primary"
                className="hidden lg:inline-flex"
              >
                Join Now
              </Button>

              {/* Hamburger */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="group flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-line transition-colors hover:border-accent lg:hidden"
              >
                <span className="h-px w-4 bg-fg transition-colors group-hover:bg-accent" />
                <span className="h-px w-4 bg-fg transition-all group-hover:w-2.5 group-hover:bg-accent" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[110] flex flex-col bg-ink lg:hidden"
            initial={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
          >
            <div className="container-x flex h-[64px] shrink-0 items-center justify-between border-b border-line">
              <Logo onClick={() => setMenuOpen(false)} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto">
              <ul className="flex flex-col pt-6">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.055, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-fg-muted">
                          0{i + 1}
                        </span>
                        <span
                          className={cn(
                            "display text-[2rem] leading-none transition-colors duration-300",
                            isActive(item.href) ? "text-accent" : "text-fg group-hover:text-accent",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-fg-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="py-8"
                initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Button href="/membership#plans" size="lg" className="w-full" onClick={() => setMenuOpen(false)}>
                  Join STARS GYM
                </Button>
              </motion.div>
            </nav>

            <motion.div
              className="container-x shrink-0 border-t border-line py-5"
              initial={reduce ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-5">
                  <a
                    href={telHref}
                    className="flex items-center gap-2 text-[13px] text-fg-2 transition-colors hover:text-accent"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                    {site.phone.display}
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="text-fg-2 transition-colors hover:text-accent"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted">
                  Tadepalle · AP
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
