import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Eye, Compass, FileText, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { StatsSection } from "@/components/home/StatsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "About Gowin Buildworks | Turnkey Builders in Bangalore",
  description:
    "Led by a contractor with 25 years of hands-on experience building and renovating homes and properties across Bangalore. Many homes and properties built and renovated over 25 years.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    title: "Itemised Scope & Material List",
    description:
      "Every material and brand is agreed in writing before work begins—no vague lump sums.",
    icon: Eye,
  },
  {
    title: "Stage-Wise Payments",
    description:
      "Payments are linked to completed stages of work on site rather than arbitrary calendar dates.",
    icon: FileText,
  },
  {
    title: "Behind-the-Wall Care",
    description:
      "Pipes, electrical conduits, waterproofing, and structural steel get the same care as your final finishes.",
    icon: ShieldCheck,
  },
  {
    title: "One Point of Contact",
    description:
      "One contractor team takes full responsibility once your approved plans are in hand.",
    icon: Compass,
  },
];

// PENDING OWNER CONFIRMATION: team and milestone placeholders are kept hidden until confirmed details are supplied.

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-charcoal pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div aria-hidden="true" className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About" }]} theme="dark" />
          <Reveal>
            <SheetLabel sheet="A-03" title="PRACTICE & ETHOS" theme="dark" className="mt-6" />
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              25 Years of Hands-On Building Experience Across Bangalore.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Led by a contractor with 25 years of hands-on experience building and renovating homes and properties across Bangalore, with many homes and properties built and renovated over 25 years.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PENDING OWNER CONFIRMATION: stats hidden when showStats is false */}
      {siteConfig.showStats && <StatsSection />}

      {/* Story, Mission & Vision */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-border shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=72"
                  alt="Construction team reviewing site progress in Bangalore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                How We Work
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Straightforward site execution, without the usual guesswork.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-dark">
                Too often, homeowners in Bangalore are forced to act as full-time site supervisors—coordinating between masons, plumbers, electricians, and painters while worrying about material quality and surprise bills.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-dark">
                Once you have your approved plans in hand, Gowin Buildworks takes full responsibility for civil construction, waterproofing, roof and terrace heat-proofing, plumbing, electrical, painting, and finishing—backed by written material lists and regular WhatsApp photo updates.
              </p>

              <div className="mt-8 grid gap-6 border-t border-cream-border pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent-ink">
                    Our Approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    Itemised estimates, agreed material brands in writing, stage-wise payments, and clear communication from start to handover.
                  </p>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent-ink">
                    Built for Bangalore
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    Monsoon drainage, summer roof heat, and hard-water plumbing are planned for from the start.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-cream-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              How Every Site Is Run
            </h2>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <RevealItem key={v.title}>
                  <div className="h-full rounded-2xl border border-cream-border bg-white p-6 shadow-xs">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-sans text-lg font-semibold text-charcoal">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                      {v.description}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealStagger>

          <div className="mt-10">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline"
            >
              See our 6-step building process
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
