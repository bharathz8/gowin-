import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { SheetLabel } from "./drawing/SheetLabel";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function CtaBanner({
  title = "Planning to build or renovate in Bangalore?",
  subtitle = "Speak with our engineering team for a transparent, itemized turnkey estimate tailored to your plot and architectural goals.",
  ctaText = "Get a Free Quote",
  ctaHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-charcoal py-16 text-cream sm:py-20">
      <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-charcoal-light/80 p-8 backdrop-blur-sm sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <SheetLabel sheet="A-99" title="START YOUR BUILD" theme="dark" />
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-cream/75">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={ctaHref}
                data-cursor="key"
                className="btn-tape inline-flex items-center gap-2 rounded-lg bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent-ink"
              >
                {ctaText}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
