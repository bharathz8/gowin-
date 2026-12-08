import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Ruler, Layers, Calendar } from "lucide-react";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

const ProjectGallery = dynamic(
  () => import("@/components/projects/ProjectGallery").then((m) => m.ProjectGallery),
  {
    loading: () => (
      <div className="h-80 animate-pulse rounded-2xl bg-cream-dark" />
    ),
  }
);

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} | ${project.category} Project`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.slug}`,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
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
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
            theme="dark"
          />
          <Reveal>
            <SheetLabel sheet="A-07" title={project.category} theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {project.summary}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Spec Strip */}
      <section className="border-b border-cream-border bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-dark">
                Location
              </p>
              <p className="mt-0.5 text-sm font-semibold text-charcoal">
                {project.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ruler className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-dark">
                Plot Size
              </p>
              <p className="mt-0.5 text-sm font-semibold text-charcoal">
                {project.plotSize}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-dark">
                Built-Up Area
              </p>
              <p className="mt-0.5 text-sm font-semibold text-charcoal">
                {project.builtUpArea}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-dark">
                Completion
              </p>
              <p className="mt-0.5 text-sm font-semibold text-charcoal">
                {project.year}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content & Gallery */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Project Scope
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                  {project.scope}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-dark">
                  {project.description.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-wider text-charcoal">
                  Engineering &amp; Design Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-cream-border pt-6">
                  <p className="text-xs text-muted-dark">
                    Planning a build in this part of Bangalore?{" "}
                    <Link
                      href={`/areas/${project.areaSlug}`}
                      className="font-semibold text-accent hover:underline"
                    >
                      View local area guide →
                    </Link>
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <ProjectGallery images={project.gallery} />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to build something similar on your plot?"
        subtitle="Book a consultation with our architectural and civil engineering team in Bangalore."
      />
    </>
  );
}
