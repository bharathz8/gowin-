import Link from "next/link";

const items = [
  { label: "TURNKEY HOME CONSTRUCTION", href: "/services/residential-construction" },
  { label: "HOME CONSTRUCTION", href: "/services/residential-construction" },
  { label: "HOME RENOVATION", href: "/services/renovation-remodeling" },
  { label: "COMMERCIAL CONSTRUCTION", href: "/services/commercial-construction" },
  { label: "WATERPROOFING", href: "/services/renovation-remodeling" },
  { label: "ROOF & TERRACE HEAT-PROOFING", href: "/services/renovation-remodeling" },
  { label: "PAINTING", href: "/services/interior-finishing" },
  { label: "PLUMBING", href: "/services/plumbing-services" },
  { label: "ELECTRICAL", href: "/services/electrical-services" },
];

export function ServicesMarquee() {
  return (
    <div
      aria-label="Core construction and property improvement services"
      className="overflow-hidden border-y border-white/15 bg-charcoal-light py-4 text-cream"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="flex items-center gap-8">
            <Link
              href={item.href}
              className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-cream/85 transition-colors hover:text-accent-bright sm:text-sm"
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
