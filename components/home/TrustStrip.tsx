import { Check } from "lucide-react";
import { homeTrustItems } from "@/data/home";

export function TrustStrip() {
  return (
    <section
      aria-label="Key company highlights"
      className="border-y border-white/15 bg-charcoal-light py-5 text-cream"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-between">
          {homeTrustItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-cream/90 sm:text-[13px]"
            >
              <Check className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
