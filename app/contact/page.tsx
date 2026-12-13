import type { Metadata } from "next";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { areasData } from "@/data/areas";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { SheetLabel } from "@/components/drawing/SheetLabel";
import { ContactHandoverPanel } from "@/components/contact/ContactHandoverPanel";

const GoogleMapEmbed = dynamic(
  () => import("@/components/contact/GoogleMapEmbed").then((m) => m.GoogleMapEmbed),
  {
    loading: () => (
      <div className="h-[380px] animate-pulse rounded-2xl bg-cream-dark" />
    ),
  }
);

export const metadata: Metadata = {
  title: "Contact Gowin Buildworks | Request a Project Estimate",
  description:
    "Contact Gowin Buildworks to request a project estimate for home construction or renovation in Bangalore. Call, WhatsApp, or share your plot details.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-12" title="CONTACT & HANDOVER" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Plot in. Keys out. Let’s talk.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Share your plot location, approximate dimensions, and goals. We will schedule a site visit and prepare an itemised estimate with a written material list.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-cream-border bg-white p-7 shadow-xs">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Direct Contact
                </h2>
                <ul className="mt-6 space-y-5 text-sm text-charcoal/85">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Location</p>
                      <p className="mt-0.5 text-muted-dark">
                        {siteConfig.address.display}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Phone</p>
                      <a
                        href={siteConfig.phoneHref}
                        className="mt-0.5 block text-muted-dark hover:text-accent"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-0.5 block text-muted-dark hover:text-accent"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Working Hours</p>
                      <p className="mt-0.5 text-muted-dark">{siteConfig.workingHours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 grid gap-3 border-t border-cream-border pt-6 sm:grid-cols-2">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-charcoal bg-charcoal px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent-cta hover:border-accent-cta"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Tap to Call
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-cream-border bg-white p-7 shadow-xs">
                <h2 className="font-serif text-xl font-semibold text-charcoal">
                  Bangalore Service Areas
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {areasData.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="rounded-full border border-cream-border bg-cream px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-accent hover:text-accent"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Key-Turn Handover Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
                <ContactHandoverPanel />
              </Suspense>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <GoogleMapEmbed />
        </div>
      </section>
    </>
  );
}
