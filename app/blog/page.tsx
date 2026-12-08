import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "Bangalore Home Construction Blog & Guides",
  description:
    "Practical guides on home construction costs, turnkey vs contractor building, and BBMP/BDA approvals in Bangalore from Gowin Buildworks.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-11" title="FIELD NOTES & GUIDES" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Construction Insights for Bangalore Plot Owners
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Clear, engineering-backed guides on budgeting, approvals, material selection, and turnkey execution in Bengaluru.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealStagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <RevealItem key={post.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-charcoal-light"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs text-muted-dark">
                        <span className="font-semibold uppercase tracking-wider text-accent">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.readingTime}
                        </span>
                      </div>
                      <h2 className="mt-3 font-serif text-2xl font-semibold text-charcoal">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors group-hover:text-accent"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-dark">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-cream-border pt-4 text-xs text-muted-dark">
                      <span>{post.publishedAt}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                      >
                        Read Article
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
