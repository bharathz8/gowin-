import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-charcoal px-4 pt-20 text-center text-cream">
      <div className="max-w-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Error 404
        </p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-cream sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-cream/75">
          The page you are looking for may have moved or does not exist. Let’s get you back to our main showcase.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-cream hover:border-accent hover:text-accent"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
