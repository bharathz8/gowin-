import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SheetLabel } from "@/components/drawing/SheetLabel";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { CostEstimatorClient } from "@/components/estimator/CostEstimatorClient";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Home Construction Cost Estimator in Bangalore | Plot-to-Key",
  description:
    "Estimate your turnkey home construction budget in Bangalore using our interactive Plot-to-Key Estimator. Compare Standard, Premium, and Luxury finish tiers.",
  alternates: {
    canonical: "/cost-estimator",
  },
};

const estimatorFaqs = [
  {
    question: "How accurate is the Plot-to-Key Cost Estimator?",
    answer:
      "The estimator provides an indicative planning range based on typical Bangalore construction specifications. An exact quote is prepared only after a site visit, soil check, and itemized Bill of Quantities (BOQ).",
  },
  {
    question: "What is usually excluded from base per-sq-ft construction rates?",
    answer:
      "Statutory plan sanction fees, BESCOM/BWSSB connection deposits, borewell drilling, deep foundation rock excavation, and loose furniture are typically itemized separately based on actual site conditions.",
  },
  {
    question: "Can I customize materials across Standard and Premium tiers?",
    answer:
      "Yes. Our BOQ lets you mix and match—for example, pairing Standard vitrified tiles in secondary rooms with Premium stone or teak joinery in living spaces.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: estimatorFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function CostEstimatorPage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Cost Estimator" }]} theme="dark" />
          <SheetLabel sheet="A-08" title="COST ESTIMATOR" theme="dark" className="mt-6" />
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Plot-to-Key Construction Cost Estimator
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            No surprises. Just sq ft and square deals. Adjust your plot size, target built-up area, and finish level to see an indicative budget range for Bangalore.
          </p>
        </div>
      </section>

      <section className="bg-cream bg-paper-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CostEstimatorClient />
        </div>
      </section>

      <section className="bg-cream-dark py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">
            Understanding Bangalore Construction Costs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-dark">
            Two quotes with the same per-square-foot number can differ dramatically in steel grade, waterproofing layers, plumbing pressure testing, and electrical safety gear. Always compare an itemized BOQ rather than a headline rate alone.
          </p>
          <div className="mt-8">
            <FaqAccordion items={estimatorFaqs} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
