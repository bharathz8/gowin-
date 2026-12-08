"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + images.length) % images.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.map((img, idx) => (
          <button
            key={img.src + idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`group relative overflow-hidden rounded-2xl border border-cream-border bg-white text-left shadow-sm transition-shadow hover:shadow-xl ${
              idx === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full overflow-hidden ${
                idx === 0 ? "aspect-[16/9]" : "aspect-[16/11]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={idx === 0 ? "(max-width: 1024px) 100vw, 80vw" : "(max-width: 768px) 100vw, 45vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/80 text-cream opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="px-5 py-3.5 text-sm text-muted-dark">{img.caption}</p>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Project photo lightbox"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-charcoal/80 text-cream hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-charcoal">
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-cream/85">
                <p>{images[activeIndex].caption}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-cream/60">
                    {activeIndex + 1} / {images.length}
                  </span>
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (activeIndex - 1 + images.length) % images.length
                          )
                        }
                        aria-label="Previous image"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-accent hover:text-accent"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((activeIndex + 1) % images.length)
                        }
                        aria-label="Next image"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-accent hover:text-accent"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
