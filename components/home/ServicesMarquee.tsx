import Link from "next/link";

const items = [
  { label: "RESIDENTIAL", href: "/services/residential-construction" },
  { label: "COMMERCIAL", href: "/services/commercial-construction" },
  { label: "RENOVATION", href: "/services/renovation-remodeling" },
  { label: "PLUMBING", href: "/services/plumbing-services" },
  { label: "ELECTRICAL", href: "/services/electrical-services" },
  { label: "INTERIORS", href: "/services/interior-finishing" },
];

export function ServicesMarquee() {
  return (
    <div
      aria-label="Core construction disciplines"
      className="overflow-hidden border-y border-white/15 bg-charcoal-light py-4 text-cream"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="flex items-center gap-8">
            <Link
              href={item.href}
              className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-cream/85 transition-colors hover:text-accent-bright sm:text-sm"
            >
              {item.label}
            </Link>
            <span aria-hidden="true" className="text-accent-bright">
              —
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
