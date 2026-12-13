import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  FileText,
  ShieldCheck,
  MessageCircle,
  Users,
  CloudRain,
  Award,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import {
  homeServicesCards,
  homeDifferentiators,
  homeProcessSteps,
  homeFaqs,
} from "@/data/home";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { GlowCard } from "@/components/GlowCard";
import { JsonLd } from "@/components/JsonLd";
import { SheetLabel } from "@/components/drawing/SheetLabel";
import { DimensionLine } from "@/components/drawing/DimensionLine";
import { CropMarks } from "@/components/drawing/CropMarks";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ScrollBuildHouse } from "@/components/home/ScrollBuildHouse";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { KeyTurnHandover } from "@/components/home/KeyTurnHandover";

export const metadata: Metadata = {
  title: {
    absolute: "Gowin Buildworks | Turnkey Home Construction in Bangalore",
  },
  description:
    "Plot in. Keys out. Turnkey home construction in Bangalore, backed by 25 years of building experience. New homes, renovations, plumbing and electrical.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Gowin Buildworks | Turnkey Home Construction in Bangalore",
    description:
      "Plot in. Keys out. Turnkey home construction in Bangalore, backed by 25 years of building experience. New homes, renovations, plumbing and electrical.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Gowin Buildworks — Home Construction & Renovation Company in Bangalore",
      },
    ],
  },
};

const differentiatorIcons = {
  FileText,
  ShieldCheck,
  MessageCircle,
  Users,
  CloudRain,
  Award,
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

      {/* 2. Trust Strip */}
      <div id="trust-strip">
        <TrustStrip />
      </div>

      {/* 3. Signature Scroll-Built House + X-Ray */}
      <ScrollBuildHouse />

      {/* 4. Services Marquee */}
      <ServicesMarquee />

      {/* 5. Introduction Section */}
      <section className="relative bg-cream bg-paper-grain py-20 sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative pb-6 pr-6">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-8 right-0 top-8 rounded-2xl border border-blueprint/30 bg-blueprint/5"
                />
                <CropMarks>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-charcoal/15 shadow-xl">
                    <Image
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=72"
                      alt="Residential home construction and site planning in Bangalore"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </CropMarks>
                <div className="absolute -bottom-2 left-4 z-10 rounded-lg border border-white/15 bg-charcoal px-5 py-3 text-cream shadow-lg">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-bright">
                    25 Years Building Experience
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    {siteConfig.tagline}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <SheetLabel sheet="A-03" title="ABOUT GOWIN BUILDWORKS" />
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                Building Homes and Transforming Spaces Across Bangalore
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-dark">
                Led by a contractor with 25 years of hands-on experience building and renovating homes and properties across Bangalore. Many homes and properties have been built and renovated over 25 years with a focus on sound structure and neat finishing.
              </p>
              <DimensionLine label="ONE RELIABLE CONSTRUCTION PARTNER" className="my-6" />
              <p className="text-base leading-relaxed text-muted-dark">
                Once your approved plans are in hand, we take full responsibility for turnkey home construction, new builds, renovations, waterproofing, roof and terrace heat-proofing, painting, plumbing, electrical and commercial works.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  data-cursor="key"
                  className="btn-tape inline-flex items-center gap-2 rounded-lg bg-charcoal px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-accent-cta"
                >
                  About Gowin Buildworks
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
                >
                  See How We Work
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Services Section (8 Cards) */}
      <section className="bg-charcoal py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SheetLabel sheet="A-04" title="SERVICES" theme="dark" />
                <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
                  Our Construction &amp; Property Improvement Services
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

          <RevealStagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {homeServicesCards.map((service, index) => (
              <RevealItem key={service.title}>
                <GlowCard className="group h-full rounded-2xl border border-white/10 bg-charcoal-light p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs font-semibold text-accent-bright">
                        0{index + 1}
                      </span>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-cream">
                        {service.title}
                      </h3>
                      <div
                        aria-hidden="true"
                        className="mt-3 h-0.5 w-10 bg-accent transition-all duration-300 group-hover:w-20"
                      />
                      <p className="mt-4 text-sm leading-relaxed text-cream/75">
                        {service.description}
                      </p>
                    </div>

                    <Link
                      href={service.href}
                      data-cursor="key"
                      className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright hover:underline"
                    >
                      {service.cta}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </GlowCard>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* 7. Differentiator Section: Why Choose Us (6 Points) */}
      <section className="bg-cream-dark bg-paper-grain py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <SheetLabel sheet="A-05" title="WHY WORK WITH US" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Construction Without the Guesswork
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-dark">
                Building or renovating a property is a major investment. You should know what is happening, what comes next and how your budget is being spent.
              </p>
            </div>
          </Reveal>

          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeDifferentiators.map((item, idx) => {
              const Icon = differentiatorIcons[item.icon];
              return (
                <RevealItem key={item.title}>
                  <GlowCard
                    glowColor="rgba(184, 138, 59, 0.1)"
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

      {/* 8. Brand Principle Section (Wording approved in principle by owner; confirm final text.) */}
      <section className="border-y border-white/15 bg-charcoal py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <SheetLabel sheet="A-06" title="OUR PRINCIPLE" theme="dark" />
            <blockquote className="mt-6">
              <p className="font-serif text-3xl font-semibold leading-snug text-cream sm:text-4xl lg:text-5xl">
                “Cheap work may save you ₹10 today. It can cost you ₹100 tomorrow. We don’t build that way.”
              </p>
            </blockquote>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
              Every shortcut hidden behind a wall, in a slab or under a floor eventually shows itself. At Gowin Buildworks we choose proper materials, careful workmanship and neat finishing, so the home you receive stays sound long after handover.
            </p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-accent-bright">
              The Gowin Buildworks way
            </p>
          </Reveal>
        </div>
      </section>

      {/* 9. Process Section: How We Work (6 Steps) */}
      <section className="relative bg-cream py-20 text-charcoal sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-8 md:flex-row md:items-end">
              <div>
                <SheetLabel sheet="A-07" title="PROCESS" />
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl lg:text-5xl">
                  How We Work
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink hover:underline"
              >
                Detailed Process
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeProcessSteps.map((item) => (
              <RevealItem key={item.step}>
                <div className="h-full rounded-2xl border border-charcoal/12 bg-white p-7 shadow-sm">
                  <span className="font-serif text-4xl font-semibold text-accent-ink">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-dark">
                    {item.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* PENDING OWNER CONFIRMATION: showFounderNote, showTestimonials, showStats remain false */}
      {siteConfig.showFounderNote && null}
      {siteConfig.showTestimonials && null}
      {siteConfig.showStats && null}

      {/* 10. Service Area / Local SEO Section */}
      <section className="bg-cream-dark py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-charcoal/15 bg-white p-8 shadow-sm sm:p-12">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {siteConfig.address.display}
              </div>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Serving Homeowners and Businesses Across Bangalore
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-dark">
                Gowin Buildworks provides home construction, turnkey construction, renovation and related building services across Bangalore. Whether you are building a new home, renovating an existing property or planning commercial construction, our team can help you plan and execute your project.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <SheetLabel sheet="A-09" title="COMMON QUESTIONS" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={homeFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Final CTA with Key-Turn Handover */}
      <section id="handover-cta" className="relative bg-charcoal py-20 text-cream sm:py-28">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <SheetLabel sheet="A-10" title="START YOUR PROJECT" theme="dark" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl">
                Planning to build or renovate in Bangalore?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/75">
                Share your plot or property details and what you have in mind. We will respond with a clear scope and itemised estimate.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/cost-estimator"
                  data-cursor="key"
                  className="btn-tape inline-flex items-center gap-2 rounded-lg bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-accent-ink"
                >
                  Get a Project Estimate
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  Message Us on WhatsApp
                </a>
              </div>

              <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6 text-sm text-cream/80">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <a href={siteConfig.phoneHref} className="hover:text-accent-bright">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-accent-bright">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <span>{siteConfig.address.display}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <span>{siteConfig.workingHours}</span>
                </li>
              </ul>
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
