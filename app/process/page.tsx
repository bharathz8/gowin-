import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "Our Turnkey Construction Process",
  description:
    "Discover Gowin Buildworks' 6-stage turnkey construction process in Bangalore: Consultation, Design & Planning, Approvals & Estimation, Construction, Quality Checks, and Handover.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Process" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-06" title="EXECUTION ROADMAP" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              A Transparent, 6-Stage Construction Process
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Every project follows a structured engineering roadmap—with locked material brands, milestone-linked billing, and documented quality checks at every stage.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-charcoal pb-24 pt-8 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProcessTimeline detailed />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
