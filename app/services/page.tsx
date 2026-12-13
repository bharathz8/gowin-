import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { GlowCard } from "@/components/GlowCard";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "Construction & Contracting Services in Bangalore",
  description:
    "Explore turnkey residential construction, commercial construction, home renovation, plumbing, electrical, and interior finishing services in Bangalore by Gowin Buildworks.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-04" title="DISCIPLINES" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Construction &amp; Contracting Services in Bangalore
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Whether you are building a new home once your plans are approved, developing a commercial property, or renovating an existing space, Gowin Buildworks delivers coordinated construction and finishing across Bangalore.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealStagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <RevealItem key={service.slug}>
                <GlowCard
                  glowColor="rgba(184, 138, 59, 0.1)"
                  className="group flex h-full flex-col rounded-2xl border border-cream-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <Link href={`/services/${service.slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-charcoal">
                          {service.shortTitle}
                        </h2>
                        <div
                          aria-hidden="true"
                          className="mt-3 h-0.5 w-10 bg-accent transition-all duration-300 group-hover:w-20"
                        />
                        <p className="mt-3 text-sm leading-relaxed text-muted-dark">
                          {service.summary}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-cream-border pt-4">
                          {service.whatsIncluded.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-charcoal/80"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        Explore {service.shortTitle}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </div>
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
