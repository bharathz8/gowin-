import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, store, and protect your project enquiry information.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-charcoal pb-12 pt-32 text-cream sm:pt-36">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} theme="dark" />
          <h1 className="mt-6 font-serif text-4xl font-semibold text-cream sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-cream/65">
            Last updated: {siteConfig.copyrightYear}
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-muted-dark sm:px-6 sm:text-base lg:px-8">
          <p>
            {siteConfig.name} (“we”, “our”, “us”) respects your privacy and is committed to protecting the personal information you share when requesting a construction consultation or quote.
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-charcoal">
            Information We Collect
          </h2>
          <p>
            When you submit our enquiry form or contact us via phone, email, or WhatsApp, we collect your name, phone number, email address, plot location, budget band, and project details solely to respond to your request and prepare project estimates.
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-charcoal">
            How We Use Your Information
          </h2>
          <p>
            We use your contact information exclusively for consultation scheduling, site visits, project estimation, and client communication. We do not sell or rent your personal data to third-party marketers.
          </p>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-charcoal">
            Contact Us
          </h2>
          <p>
            For questions regarding your data or to request deletion, email us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-accent underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
