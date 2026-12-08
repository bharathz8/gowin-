"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { projectsData, type ProjectCategory } from "@/data/projects";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Renovation",
];

interface FeaturedProjectsProps {
  limit?: number;
}

export function FeaturedProjects({ limit }: FeaturedProjectsProps) {
  const [activeTab, setActiveTab] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeTab === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeTab);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const active = activeTab === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active
                  ? "bg-charcoal text-cream shadow-sm"
                  : "border border-cream-border bg-white text-charcoal/75 hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {displayed.map((project) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative aspect-[16/11] overflow-hidden bg-charcoal-light"
              >
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream backdrop-blur-sm">
                  {project.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-muted-dark">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {project.location}
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors group-hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-cream-border pt-4 text-xs text-muted-dark">
                  <span>Plot: {project.plotSize}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-accent-ink hover:underline"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
