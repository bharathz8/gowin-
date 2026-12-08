import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowUpRight, ShieldCheck } from "lucide-react";
import { servicesData, getServiceBySlug } from "@/data/services";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";
import type { EnquiryFormValues } from "@/lib/enquiry-schema";

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | ${siteConfig.name}`,
      description: service.metaDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

function mapSlugToProjectType(slug: string): EnquiryFormValues["projectType"] {
  switch (slug) {
    case "commercial-construction":
      return "Commercial Construction";
    case "renovation-remodeling":
      return "Home Renovation";
    case "plumbing-services":
    case "electrical-services":
      return "Plumbing & Electrical";
    case "interior-finishing":
      return "Interior & Finishing";
    default:
      return "Residential Construction";
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = projectsData.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "GeneralContractor",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-charcoal pb-16 pt-32 text-cream sm:pb-24 sm:pt-36">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/70"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.shortTitle },
            ]}
            theme="dark"
          />
          <Reveal>
            <SheetLabel sheet="A-04" title={service.shortTitle} theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {service.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-ink"
              >
                Request Estimate
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
              >
                View Related Projects
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What's Included & Benefits */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                What’s Included in {service.shortTitle}
              </h2>
              <p className="mt-3 text-base text-muted-dark">{service.tagline}</p>

              <ul className="mt-8 space-y-4">
                {service.whatsIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-xl border border-cream-border bg-white p-4 shadow-xs"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-charcoal sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-cream-border bg-charcoal p-8 text-cream">
                <div className="flex items-center gap-2.5 text-accent">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Key Advantages
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-cream">
                  Why choose Gowin Buildworks
                </h2>
                <ul className="mt-6 space-y-4">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm text-cream/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs text-cream/65">
                    Also serving neighborhoods across Bangalore:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <Link href="/areas/whitefield" className="text-accent hover:underline">
                      Whitefield
                    </Link>
                    <span>•</span>
                    <Link href="/areas/hsr-layout" className="text-accent hover:underline">
                      HSR Layout
                    </Link>
                    <span>•</span>
                    <Link href="/areas/jp-nagar" className="text-accent hover:underline">
                      JP Nagar
                    </Link>
                    <span>•</span>
                    <Link href="/areas" className="text-cream/80 hover:text-accent">
                      All Areas
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service-Specific Process */}
      <section className="bg-charcoal py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Execution Methodology
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl">
              How we deliver {service.shortTitle}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-charcoal-light p-6">
                  <span className="font-serif text-3xl font-semibold text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-lg font-semibold text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                    Portfolio
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                    Related Bangalore Projects
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  All Projects
                </Link>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
                      {project.category} • {project.location}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-dark">{project.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service FAQs + Enquiry Form */}
      <section id="service-enquiry" className="bg-cream-dark py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                {service.shortTitle} FAQs
              </h2>
              <div className="mt-6">
                <FaqAccordion items={service.faqs} />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-cream-border bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Get a Free {service.shortTitle} Quote
                </h2>
                <p className="mt-1.5 text-sm text-muted-dark">
                  Share your plot location and requirements for an itemized estimate.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    defaultProjectType={mapSlugToProjectType(service.slug)}
                    theme="light"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
