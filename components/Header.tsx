"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-charcoal/95 py-3 shadow-lg shadow-black/20 backdrop-blur-md border-b border-white/10"
            : "bg-charcoal/70 py-4 backdrop-blur-sm border-b border-white/5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-cream focus-visible:outline-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/40 bg-charcoal-light transition-colors group-hover:border-accent">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-accent"
              >
                <path
                  d="M3 20V9L12 3L21 9V20"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
                <path
                  d="M8 20V13H16V20"
                  stroke="#F7F4EF"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
                <path d="M12 3V9" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-tight text-cream sm:text-xl">
                Gowin
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-cream/70">
                Buildworks
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-cream"
                      : "text-cream/75 hover:text-cream"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-md bg-accent-cta px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-ink sm:inline-flex"
            >
              Get Free Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-cream transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between border-l border-white/10 bg-charcoal p-6 text-cream shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-serif text-lg font-semibold text-cream">
                    {siteConfig.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-cream hover:border-accent hover:text-accent"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1">
                  {siteConfig.navLinks.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                          active
                            ? "bg-white/10 text-accent"
                            : "text-cream/85 hover:bg-white/5 hover:text-cream"
                        }`}
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-cream transition-colors hover:border-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Get Free Quote
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
