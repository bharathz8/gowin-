import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for using the ${siteConfig.name} website and requesting construction estimates.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-charcoal pb-12 pt-32 text-cream sm:pt-36">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Terms of Service" }]} theme="dark" />
          <h1 className="mt-6 font-serif text-4xl font-semibold text-cream sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-cream/65">
            Last updated: {siteConfig.copyrightYear}
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-muted-dark sm:px-6 sm:text-base lg:px-8">
          <p>
            By accessing the {siteConfig.name} website, you agree to the following terms governing the informational content and consultation requests provided on this site.
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-charcoal">
            Estimates &amp; Project Contracts
          </h2>
          <p>
            Information, timelines, and indicative scope descriptions on this website are for general planning guidance. Formal project pricing, specifications, and delivery schedules are governed strictly by the signed turnkey construction agreement and itemized Bill of Quantities (BOQ).
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-charcoal">
            Intellectual Property
          </h2>
          <p>
            All architectural concepts, copy, branding, and visual assets presented on this website belong to {siteConfig.name} or are licensed for display and may not be reproduced commercially without permission.
          </p>
        </div>
      </section>
    </>
  );
}
