"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export function HeroSection() {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      conn?.saveData ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g"
    ) {
      return;
    }

    let mounted = false;
    const mount = () => {
      if (mounted) return;
      mounted = true;
      setMountVideo(true);
    };
    const timer = window.setTimeout(mount, 1200);
    window.addEventListener("pointerdown", mount, { once: true, passive: true });
    window.addEventListener("scroll", mount, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", mount);
      window.removeEventListener("scroll", mount);
    };
  }, []);

  return (
    <section className="relative flex min-h-[94vh] items-center overflow-hidden bg-charcoal pt-20 text-cream">
      {/* Poster Image Fallback (priority for fast LCP) */}
      <Image
        src={siteConfig.heroPosterUrl}
        alt="Modern home construction in Bangalore by Gowin Buildworks"
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center transition-opacity duration-700 ${
          videoReady ? "opacity-0" : "opacity-65"
        }`}
      />

      {/* Background Construction Timelapse Video */}
      {mountVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-70" : "opacity-0"
          }`}
        >
          <source src={siteConfig.heroVideoUrl} type="video/mp4" />
        </video>
      )}

      {/* Architectural Dark Gradient & Blueprint Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/50 to-charcoal"
      />
      <div aria-hidden="true" className="bg-arch-grid-dark absolute inset-0 opacity-65" />

      {/* Self-drawing Blueprint Dimension Frame Overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 hidden h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:block"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.rect
          x="1"
          y="1"
          width="1198"
          height="698"
          stroke="rgba(246,243,235,0.16)"
          strokeWidth="1"
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="0"
          y1="88"
          x2="1200"
          y2="88"
          stroke="rgba(184,138,59,0.32)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        />
      </svg>

      {/* Edge Measurement Annotations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-24 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-cream/50 lg:block"
      >
        BLR • 12.9716° N / 77.5946° E
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-cream/50 lg:block"
      >
        SCALE 1:100 • TURNKEY
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <SheetLabel sheet="A-01" title="HOME" revision="REV 01" theme="dark" />

          {/* Oversized Editorial Headline + SEO H1 */}
          <h1 className="mt-6">
            <span className="block overflow-hidden font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-cream sm:text-7xl lg:text-[6.5rem]">
              <motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                PLOT IN.
              </motion.span>
            </span>

            <span className="mt-1 block overflow-hidden font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-accent-bright sm:text-7xl lg:text-[6.5rem]">
              <motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                KEYS OUT.
              </motion.span>
            </span>

            <span className="mt-5 block font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cream/90 sm:text-sm">
              Turnkey Home Construction in Bangalore
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            We take your Bangalore plot and hand you the keys—architecture, approvals, civil structure, concealed MEP, and interiors under one square deal.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              data-cursor="key"
              className="btn-tape inline-flex items-center gap-2 rounded-lg bg-accent-cta px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-ink"
            >
              Get Free Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/cost-estimator"
              data-cursor="key"
              className="btn-tape inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-4 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              Plot-to-Key Estimator
            </Link>
            <Link
              href="#house-builder"
              className="inline-flex items-center gap-2 px-3 py-3 font-mono text-xs uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-accent-bright"
            >
              Watch It Build ↓
            </Link>
          </div>
        </div>
      </div>

      {/* Plumb-Line Scroll Cue */}
      <a
        href="#house-builder"
        aria-label="Scroll to the interactive house builder"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-cream/70 transition-colors hover:text-accent-bright"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.26em]">
          Plumb Line
        </span>
        <motion.svg
          width="18"
          height="42"
          viewBox="0 0 18 42"
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <line x1="9" y1="0" x2="9" y2="27" stroke="currentColor" strokeWidth="1" />
          <path d="M9 39L14 29H4L9 39Z" fill="#B88A3B" />
        </motion.svg>
      </a>
    </section>
  );
}
