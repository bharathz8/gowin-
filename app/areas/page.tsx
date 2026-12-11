import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { areasData } from "@/data/areas";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { GlowCard } from "@/components/GlowCard";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "Bangalore Service Areas | Local Construction Guides",
  description:
    "Explore Gowin Buildworks' construction services across Bangalore—Whitefield, Sarjapur Road, HSR Layout, Yelahanka, Electronic City, JP Nagar, Hebbal, and Kanakapura Road.",
  alternates: {
    canonical: "/areas",
  },
};

export default function AreasPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Service Areas" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-10" title="BENGALURU ZONES" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Building Across Bangalore’s Key Neighborhoods
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Soil strata, water tables, lane access, and municipal guidelines vary across Bengaluru. Explore our locality-specific construction guides below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {areasData.map((area) => (
              <RevealItem key={area.slug}>
                <GlowCard
                  glowColor="rgba(184, 138, 59, 0.1)"
                  className="group h-full rounded-2xl border border-cream-border bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link href={`/areas/${area.slug}`} className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {area.zone}
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-charcoal group-hover:text-accent">
                        {area.name}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-dark">
                        {area.intro}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-charcoal group-hover:text-accent">
                      View Local Guide
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </Link>
                </GlowCard>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
