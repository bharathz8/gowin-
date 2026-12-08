"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-charcoal px-4 pt-20 text-center text-cream">
      <div className="max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Something went wrong
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-cream">
          Unable to load this view
        </h1>
        <p className="mt-3 text-sm text-cream/75">
          Please try refreshing the page or return to the homepage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-cream hover:border-accent"
          >
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
