import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { NorthArrow, ScaleBar } from "@/components/drawing/NorthArrow";

const serviceLinks = [
  { label: "Residential Construction", href: "/services/residential-construction" },
  { label: "Commercial Construction", href: "/services/commercial-construction" },
  { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
  { label: "Plumbing Services", href: "/services/plumbing-services" },
  { label: "Electrical Services", href: "/services/electrical-services" },
  { label: "Interior & Finishing", href: "/services/interior-finishing" },
];

const areaLinks = [
  { label: "Whitefield", href: "/areas/whitefield" },
  { label: "Sarjapur Road", href: "/areas/sarjapur-road" },
  { label: "HSR Layout", href: "/areas/hsr-layout" },
  { label: "Yelahanka", href: "/areas/yelahanka" },
  { label: "Electronic City", href: "/areas/electronic-city" },
  { label: "JP Nagar", href: "/areas/jp-nagar" },
  { label: "Hebbal", href: "/areas/hebbal" },
  { label: "Kanakapura Road", href: "/areas/kanakapura-road" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Architectural Title Block Frame */}
        <div className="border border-white/15">
          {/* Top Title Block Header Row */}
          <div className="grid border-b border-white/15 md:grid-cols-12">
            <div className="border-b border-white/15 p-6 md:col-span-5 md:border-b-0 md:border-r">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-bright">
                Project / Practice
              </p>
              <Link href="/" className="mt-2 inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded border border-accent/50 bg-charcoal-light">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-accent-bright"
                  >
                    <path
                      d="M3 20V9L12 3L21 9V20"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="square"
                    />
                    <path
                      d="M8 20V13H16V20"
                      stroke="#F6F3EB"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </span>
                <span className="font-serif text-2xl font-semibold text-cream">
                  {siteConfig.name}
                </span>
              </Link>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-cream/75">
                Plot in. Keys out. Turnkey home construction, commercial builds, MEP, and architectural interiors for Namma Bengaluru.
              </p>
            </div>

            <div className="grid grid-cols-2 md:col-span-7 sm:grid-cols-4">
              <div className="border-b border-r border-white/15 p-4 sm:border-b-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
                  Drawn By
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-cream">
                  Gowin Engineering Desk
                </p>
              </div>
              <div className="border-b border-white/15 p-4 sm:border-b-0 sm:border-r">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
                  Location
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-cream">
                  Bengaluru, KA
                </p>
              </div>
              <div className="border-r border-white/15 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
                  Sheet No.
                </p>
                <p className="mt-2 font-mono text-xs font-semibold text-accent-bright">
                  A-00 / INDEX
                </p>
              </div>
              <div className="flex flex-col justify-between p-4">
                <NorthArrow className="text-cream/85" />
                <ScaleBar className="mt-3 text-cream/85" />
              </div>
            </div>
          </div>

          {/* Middle Ruled Cells */}
          <div className="grid border-b border-white/15 md:grid-cols-12">
            {/* Navigation Cell */}
            <div className="border-b border-white/15 p-6 md:col-span-3 md:border-b-0 md:border-r">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/65">
                01 / Sheets
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {siteConfig.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-cream/80 transition-colors hover:text-accent-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/cost-estimator"
                    className="text-cream/80 transition-colors hover:text-accent-bright"
                  >
                    Cost Estimator
                  </Link>
                </li>
                <li>
                  <Link
                    href="/areas"
                    className="text-cream/80 transition-colors hover:text-accent-bright"
                  >
                    Service Areas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services Cell */}
            <div className="border-b border-white/15 p-6 md:col-span-4 md:border-b-0 md:border-r">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/65">
                02 / Disciplines
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-cream/80 transition-colors hover:text-accent-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Cell */}
            <div className="p-6 md:col-span-5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/65">
                03 / Site Office &amp; Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-cream/80">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <span>
                    {siteConfig.address.line1}, {siteConfig.address.line2}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <a href={siteConfig.phoneHref} className="hover:text-accent-bright">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-accent-bright">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  <span>{siteConfig.workingHours}</span>
                </li>
              </ul>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gowin Buildworks on Instagram"
                  className="flex h-8 w-8 items-center justify-center border border-white/20 text-cream/75 transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gowin Buildworks on LinkedIn"
                  className="flex h-8 w-8 items-center justify-center border border-white/20 text-cream/75 transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gowin Buildworks on YouTube"
                  className="flex h-8 w-8 items-center justify-center border border-white/20 text-cream/75 transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3v6z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gowin Buildworks on Facebook"
                  className="flex h-8 w-8 items-center justify-center border border-white/20 text-cream/75 transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Service Areas Strip */}
          <div className="border-b border-white/15 px-6 py-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-cream/70">
              <span className="font-semibold uppercase tracking-[0.2em] text-accent-bright">
                BLR Zones:
              </span>
              {areaLinks.map((area, index) => (
                <span key={area.href} className="inline-flex items-center gap-4">
                  <Link href={area.href} className="hover:text-accent-bright">
                    {area.label}
                  </Link>
                  {index < areaLinks.length - 1 && (
                    <span aria-hidden="true" className="text-white/20">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Legal Stamp */}
          <div className="flex flex-col items-start justify-between gap-3 px-6 py-4 font-mono text-[11px] text-cream/60 sm:flex-row sm:items-center">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.name} • REV 01 • BUILT FOR NAMMA BENGALURU
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-cream">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-cream">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
