import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { areasData, getAreaBySlug } from "@/data/areas";
import { servicesData } from "@/data/services";
import { getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export function generateStaticParams() {
  return areasData.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: {
      canonical: `/areas/${area.slug}`,
    },
    openGraph: {
      title: `${area.metaTitle} | ${siteConfig.name}`,
      description: area.metaDescription,
      url: `${siteConfig.url}/areas/${area.slug}`,
    },
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const relevantServices = servicesData.filter((s) =>
    area.recommendedServiceSlugs.includes(s.slug)
  );
  const featuredProject = getProjectBySlug(area.featuredProjectSlug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faqs.map((faq) => ({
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
      <JsonLd data={faqSchema} />

      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Service Areas", href: "/areas" },
              { label: area.name },
            ]}
            theme="dark"
          />
          <Reveal>
            <SheetLabel sheet="A-10" title={`${area.name} / ${area.zone}`} theme="dark" className="mt-6" />
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-bright">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {area.zone} • Bengaluru
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {area.headline}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {area.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Typical Plots & Local Engineering Considerations */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-cream-border bg-white p-7 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Plot Profiles
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                  Typical Plot Types in {area.name}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {area.typicalPlots.map((plot) => (
                    <li key={plot} className="flex items-start gap-3 text-sm text-charcoal/85">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{plot}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Site Engineering
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                Local Considerations for {area.name} Builds
              </h2>
              <div className="mt-6 space-y-4">
                {area.localConsiderations.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-cream-border bg-white p-6 shadow-xs"
                  >
                    <h3 className="font-sans text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Recommended Services & Featured Project */}
      <section className="bg-charcoal py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Recommended Services
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-cream">
                  Services Available in {area.name}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {relevantServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group rounded-xl border border-white/10 bg-charcoal-light p-5 transition-colors hover:border-accent"
                    >
                      <h3 className="font-serif text-xl font-semibold text-cream group-hover:text-accent">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-cream/70">
                        {service.summary}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                        Explore Scope
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>

            {featuredProject && (
              <div className="lg:col-span-5">
                <Reveal delay={0.1}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Featured Project
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-cream">
                    Nearby Portfolio Work
                  </h2>
                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    className="group mt-6 block overflow-hidden rounded-2xl border border-white/10 bg-charcoal-light"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={featuredProject.coverImage}
                        alt={featuredProject.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {featuredProject.category} • {featuredProject.location}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-cream group-hover:text-accent">
                        {featuredProject.title}
                      </h3>
                      <p className="mt-2 text-xs text-cream/70">
                        {featuredProject.summary}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Area FAQs & Local Enquiry */}
      <section className="bg-cream-dark py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Local FAQs
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                Building in {area.name}: Questions
              </h2>
              <div className="mt-6">
                <FaqAccordion items={area.faqs} />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-cream-border bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Book a Site Visit in {area.name}
                </h2>
                <p className="mt-1.5 text-sm text-muted-dark">
                  Our site engineer will visit your {area.name} plot for a preliminary assessment.
                </p>
                <div className="mt-6">
                  <EnquiryForm defaultLocation={area.name} theme="light" />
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
