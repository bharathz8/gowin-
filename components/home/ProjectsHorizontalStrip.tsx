"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { projectsData } from "@/data/projects";
import { CropMarks } from "@/components/drawing/CropMarks";

export function ProjectsHorizontalStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll projects left"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-accent-ink hover:text-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll projects right"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-accent-ink hover:text-accent-ink"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-7 overflow-x-auto pb-6 pt-2 scrollbar-thin"
      >
        {projectsData.map((project, idx) => (
          <div
            key={project.slug}
            className="w-[85vw] shrink-0 snap-start sm:w-[420px] lg:w-[440px]"
          >
            <CropMarks>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-charcoal/15 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/11] overflow-hidden bg-charcoal"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 640px) 85vw, 440px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle X-Ray Blueprint Hover Overlay */}
                  <div
                    aria-hidden="true"
                    className="bg-arch-grid-dark pointer-events-none absolute inset-0 bg-blueprint/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded border border-white/20 bg-charcoal/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                    0{idx + 1} / {project.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-dark">
                      <MapPin className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                      {project.location}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors group-hover:text-accent-ink"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4 font-mono text-[11px] text-muted-dark">
                    <span>PLOT: {project.plotSize}</span>
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="key"
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-accent-ink hover:underline"
                    >
                      Sheet
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </CropMarks>
          </div>
        ))}
      </div>
    </div>
  );
}
