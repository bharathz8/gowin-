"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { processStages } from "@/data/process";
import { Reveal } from "@/components/Reveal";

interface ProcessTimelineProps {
  detailed?: boolean;
}

export function ProcessTimeline({ detailed = false }: ProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative">
      {/* Vertical Progress Track */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-5 top-4 w-px bg-white/15 md:left-1/2 md:-translate-x-1/2"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScaleY, transformOrigin: "top" }}
        className="absolute bottom-4 left-5 top-4 w-0.5 bg-accent md:left-1/2 md:-translate-x-1/2"
      />

      <div className="space-y-10 md:space-y-12">
        {processStages.map((stage, index) => {
          const isEven = index % 2 === 0;
          return (
            <Reveal key={stage.step} delay={index * 0.05}>
              <div
                className={`relative grid items-start gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0 ${
                  isEven ? "" : ""
                }`}
              >
                {/* Step Marker */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-charcoal text-xs font-bold text-accent shadow-md md:left-1/2 md:-translate-x-1/2"
                >
                  {stage.step}
                </div>

                {/* Card Column */}
                <div
                  className={`rounded-2xl border border-white/10 bg-charcoal-light p-6 transition-colors hover:border-accent/40 sm:p-7 ${
                    isEven ? "md:col-start-1 md:text-right" : "md:col-start-2"
                  }`}
                >
                  <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-bright">
                    {stage.duration}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-cream">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                    {stage.summary}
                  </p>

                  {detailed && (
                    <div className={`mt-4 border-t border-white/10 pt-4 text-left`}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                        Key Deliverables
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-cream/80">
                        {stage.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-xs text-cream/60">
                        <strong className="text-cream/85">Your Role:</strong>{" "}
                        {stage.clientInvolvement}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
