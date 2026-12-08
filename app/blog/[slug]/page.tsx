import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: post.coverImage,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <article>
        <header className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
          <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.title },
              ]}
              theme="dark"
            />
            <Reveal>
              <SheetLabel sheet="A-11" title={post.category} theme="dark" className="mt-6" />
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
                {post.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-cream/70">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="bg-cream py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-cream-border shadow-lg">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-dark">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5 rounded-xl border border-cream-border bg-white p-6">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Internal Link Box */}
            <div className="mt-12 rounded-2xl border border-cream-border bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Related Service
              </p>
              <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="font-serif text-xl font-semibold text-charcoal">
                  Explore our turnkey construction scope in Bangalore
                </p>
                <Link
                  href={`/services/${post.relatedServiceSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-accent"
                >
                  View Service Details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-16 border-t border-cream-border pt-12">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                More Articles
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group rounded-2xl border border-cream-border bg-white p-5 transition-shadow hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {rel.category} • {rel.readingTime}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal group-hover:text-accent">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-dark">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
