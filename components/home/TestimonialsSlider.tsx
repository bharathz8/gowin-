"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { homeTestimonials } from "@/data/home";

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  if (homeTestimonials.length === 0) {
    return null;
  }

  const prev = () =>
    setIndex((curr) => (curr - 1 + homeTestimonials.length) % homeTestimonials.length);
  const next = () =>
    setIndex((curr) => (curr + 1) % homeTestimonials.length);

  const current = homeTestimonials[index];

  return (
    <div className="relative rounded-2xl border border-white/10 bg-charcoal-light p-8 sm:p-12">
      <Quote className="h-10 w-10 text-accent/60" aria-hidden="true" />

      <div className="mt-6 min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="font-serif text-xl leading-relaxed text-cream sm:text-2xl">
              “{current.quote}”
            </p>
            <footer className="mt-6">
              <p className="text-sm font-semibold text-cream">{current.name}</p>
              <p className="text-xs text-cream/60">{current.project}</p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
        <div className="flex items-center gap-1">
          {homeTestimonials.map((item, i) => (
            <button
              key={item.project}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View testimonial ${i + 1}`}
              aria-pressed={i === index}
              className="flex h-8 min-w-8 items-center justify-center rounded-full px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-accent" : "w-2 bg-white/35 hover:bg-white/55"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
