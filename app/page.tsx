import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  FileCheck2,
  ShieldCheck,
  Clock,
  HardHat,
  Compass,
  Wrench,
  Calculator,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { servicesData } from "@/data/services";
import { homeWhyChooseUs, homeFaqs } from "@/data/home";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { GlowCard } from "@/components/GlowCard";
import { JsonLd } from "@/components/JsonLd";
import { SheetLabel } from "@/components/drawing/SheetLabel";
import { DimensionLine } from "@/components/drawing/DimensionLine";
import { CropMarks } from "@/components/drawing/CropMarks";
import { HeroSection } from "@/components/home/HeroSection";
import { KeyTurnHandover } from "@/components/home/KeyTurnHandover";
import { ScrollBuildHouse } from "@/components/home/ScrollBuildHouse";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { StatsSection } from "@/components/home/StatsSection";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ProjectsHorizontalStrip } from "@/components/home/ProjectsHorizontalStrip";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Turnkey Home Construction in Bangalore`,
  description:
    "Plot in. Keys out. Gowin Buildworks is a turnkey house construction company in Bangalore delivering architecture, approvals, civil, MEP, and interiors under one contract.",
  alternates: {
    canonical: "/",
  },
};

const iconMap = {
  FileCheck2,
  ShieldCheck,
  Clock,
  HardHat,
  Compass,
  Wrench,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* 1. Full-Screen Video Hero */}
      <HeroSection />

      {/* 2. Signature Section: The House That Builds As You Scroll + X-Ray */}
      <ScrollBuildHouse />

      {/* 3. Services Marquee + Stats */}
      <ServicesMarquee />
      <StatsSection />

      {/* 4. Asymmetric About Snapshot */}
      <section className="relative bg-cream bg-paper-grain py-20 sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative pb-6 pr-6">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 left-8 top-8 rounded-2xl border border-blueprint/30 bg-blueprint/5"
                />
                <CropMarks>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-charcoal/15 shadow-xl">
                    <Image
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                      alt="Architectural blueprint review and modern residential construction in Bangalore"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </CropMarks>
                <div className="absolute -bottom-2 left-4 z-10 rounded-lg border border-white/15 bg-charcoal px-5 py-3 text-cream shadow-lg">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-bright">
                    Built for Namma Bengaluru
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    No surprises. Just sq ft and square deals.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <SheetLabel sheet="A-03" title="PHILOSOPHY" />
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                We build what’s behind the walls too.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-dark">
                Building in Bangalore shouldn’t mean refereeing between your architect, mason, plumber, and electrician. As a single-point house construction company in Bangalore, we own every drawing, every concrete pour, and every concealed pipe.
              </p>
              <DimensionLine label="100% TURNKEY ACCOUNTABILITY" className="my-6" />
              <p className="text-base leading-relaxed text-muted-dark">
                From geotechnical soil checks and BBMP/BDA plan coordination to pressure-tested plumbing and deep-cleaned handover—your only job is choosing the finishes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  data-cursor="key"
                  className="btn-tape inline-flex items-center gap-2 rounded-lg bg-charcoal px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-accent-cta"
                >
                  Our Story &amp; Standards
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
                >
                  See 6-Stage Process
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Services Grid with X-Ray Hover */}
      <section className="bg-charcoal py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SheetLabel sheet="A-04" title="DISCIPLINES" theme="dark" />
                <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
                  Six trades. One drawing set.
                </h2>
              </div>
              <Link
                href="/services"
                data-cursor="key"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-bright hover:underline"
              >
                All Services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <RevealStagger className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <RevealItem key={service.slug} className={index % 3 === 1 ? "lg:translate-y-6" : ""}>
                <GlowCard className="group h-full rounded-2xl border border-white/10 bg-charcoal-light transition-transform duration-300 hover:-translate-y-1.5">
                  <Link href={`/services/${service.slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* X-Ray Blueprint Hover Overlay */}
                      <div
                        aria-hidden="true"
                        className="bg-arch-grid-dark pointer-events-none absolute inset-0 bg-blueprint/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded border border-white/20 bg-charcoal/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-bright">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-cream">
                          {service.shortTitle}
                        </h3>
                        <div
                          aria-hidden="true"
                          className="mt-3 h-0.5 w-10 bg-accent transition-all duration-300 group-hover:w-20"
                        />
                        <p className="mt-3 text-sm leading-relaxed text-cream/75">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
                        View Scope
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

      {/* 6. Why Choose Us with Oversized Numbers */}
      <section className="bg-cream-dark bg-paper-grain py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <SheetLabel sheet="A-05" title="THE GOWIN STANDARD" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Built on sq ft, not excuses.
              </h2>
            </div>
          </Reveal>

          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeWhyChooseUs.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <RevealItem key={item.title}>
                  <GlowCard
                    glowColor="rgba(232, 89, 12, 0.08)"
                    className="h-full rounded-2xl border border-charcoal/12 bg-white p-7 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl font-semibold text-charcoal/10"
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-sans text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                      {item.description}
                    </p>
                  </GlowCard>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* 7. Animated Process Timeline */}
      <section className="relative bg-charcoal py-20 text-cream sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <SheetLabel sheet="A-06" title="EXECUTION ROADMAP" theme="dark" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
                From first sketch to key handover.
              </h2>
              <p className="mt-4 text-base text-cream/75">
                Milestone-linked schedules and documented engineering checks at every stage.
              </p>
            </div>
          </Reveal>

          <div className="mt-14">
            <ProcessTimeline />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              Explore Detailed Stage Deliverables
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Horizontally Scrolling Projects Strip */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SheetLabel sheet="A-07" title="SELECTED WORKS" />
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                  Crafted across Bangalore’s neighborhoods.
                </h2>
              </div>
              <Link
                href="/projects"
                data-cursor="key"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
              >
                View All Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8">
            <ProjectsHorizontalStrip />
          </div>
        </div>
      </section>

      {/* 9. Plot-to-Key Cost Estimator Teaser */}
      <section className="border-y border-charcoal/15 bg-blueprint py-16 text-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cream/90">
              A-08 / PLOT-TO-KEY ESTIMATOR
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cream sm:text-4xl">
              Curious what your Bangalore plot will cost to build?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              Run our interactive Plot-to-Key Estimator with your plot size, built-up area, and finish tier to see an indicative budget range in seconds.
            </p>
          </div>
          <Link
            href="/cost-estimator"
            data-cursor="key"
            className="btn-tape inline-flex shrink-0 items-center gap-2.5 rounded-lg bg-accent-cta px-7 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-accent-ink"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Launch Cost Estimator
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 10. Testimonials Slider */}
      <section className="bg-charcoal py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-bright">
                Client Perspectives (Editable Placeholders)
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl">
                Built on trust and transparent communication.
              </h2>
            </div>
            <TestimonialsSlider />
          </Reveal>
        </div>
      </section>

      {/* 11. FAQ Accordion */}
      <section className="bg-cream-dark py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <SheetLabel sheet="A-09" title="COMMON QUESTIONS" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Answers for Bangalore plot owners.
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={homeFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Final CTA with Enquiry Form (Replaced by Key-Turn Handover in Phase 5) */}
      <section className="relative bg-charcoal py-20 text-cream sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <SheetLabel sheet="A-10" title="HANDOVER & ENQUIRY" theme="dark" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl">
                Ready to discuss your Bangalore plot?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/75">
                Share your plot location and project goals. Our engineering lead will schedule a site visit and prepare an itemized turnkey estimate.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <KeyTurnHandover theme="dark" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
