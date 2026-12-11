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
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-charcoal pt-20 text-cream">
      {/* Poster Image Fallback (priority for fast LCP) */}
      <Image
        src={siteConfig.heroPosterUrl}
        alt="Residential home construction project in Bangalore by Gowin BuildWorks"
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
        className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/55 to-charcoal"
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
        className="pointer-events-none absolute left-6 top-24 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-cream/55 lg:block"
      >
        BLR • 12.9716° N / 77.5946° E
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-cream/55 lg:block"
      >
        20+ YEARS • BENGALURU
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <SheetLabel sheet="A-01" title="GOWIN BUILDWORKS" revision="REV 01" theme="dark" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-bright">
              {siteConfig.tagline}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            <motion.span
              className="block"
              initial={{ y: 18, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              Home Construction &amp; Renovation Company in{" "}
              <span className="text-accent-bright">Bangalore</span>
            </motion.span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            From building your new home to transforming an existing space, Gowin BuildWorks handles construction and renovation work across Bangalore with 20+ years of construction experience, transparent communication and regular project updates.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#handover-cta"
              data-cursor="key"
              className="btn-tape inline-flex items-center gap-2 rounded-lg bg-accent-cta px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-ink"
            >
              Get a Project Estimate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#recent-work"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>

      {/* Plumb-Line Scroll Cue */}
      <a
        href="#trust-strip"
        aria-label="Scroll to company highlights"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-cream/70 transition-colors hover:text-accent-bright"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.26em]">
          Scroll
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
