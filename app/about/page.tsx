import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Eye, Compass, Award, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { StatsSection } from "@/components/home/StatsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export const metadata: Metadata = {
  title: "About Gowin Buildworks | Bangalore Turnkey Builders",
  description:
    "Learn about Gowin Buildworks—our story, engineering-first construction standards, transparent BOQ pricing, and dedicated team serving Bangalore.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    title: "Radical Cost Transparency",
    description:
      "We present an itemized Bill of Quantities specifying every material grade and brand before excavation begins.",
    icon: Eye,
  },
  {
    title: "Engineering Discipline",
    description:
      "Proper concrete curing, slump checks, hydrostatic plumbing tests, and megger electrical verification are non-negotiable.",
    icon: ShieldCheck,
  },
  {
    title: "Architecture-Led Execution",
    description:
      "Natural light, cross-ventilation, and climate resilience are engineered into the structure from day one.",
    icon: Compass,
  },
  {
    title: "Single-Point Accountability",
    description:
      "One contract, one project lead, and one dedicated site engineer—eliminating vendor blame games.",
    icon: Award,
  },
];

const teamPlaceholders = [
  {
    name: "[Principal Architect — Placeholder]",
    role: "Architecture & Design Lead",
    bio: "Leads spatial planning, daylight orientation, Vastu integration, and Bangalore bye-law compliance.",
  },
  {
    name: "[Lead Structural & Civil Engineer — Placeholder]",
    role: "Head of Construction & Quality",
    bio: "Oversees RCC framing, material testing, site engineer supervision, and milestone schedules.",
  },
  {
    name: "[MEP & Interiors Lead — Placeholder]",
    role: "Plumbing, Electrical & Finishing",
    bio: "Coordinates concealed MEP services, waterproofing, joinery, and final handover snag checks.",
  },
];

const milestones = [
  {
    year: "[Year 1 — Placeholder]",
    title: "Founded in Bangalore",
    description:
      "Established with a mission to bring engineering rigor and transparent BOQs to independent home construction.",
  },
  {
    year: "[Year 3 — Placeholder]",
    title: "Expanded Turnkey MEP & Interiors",
    description:
      "Unified plumbing, electrical, and architectural finishing workflows for smoother site coordination.",
  },
  {
    year: "[Present — Placeholder]",
    title: "Serving All Major Bangalore Zones",
    description:
      "Delivering custom residential homes, commercial spaces, and structural renovations across East, South, and North Bangalore.",
  },
];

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
              Building Homes in Bangalore with Engineering Integrity.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Gowin Buildworks was created to solve the biggest pain points in Indian home building: fragmented contractors, opaque pricing, and inconsistent site supervision.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsSection />

      {/* Story, Mission & Vision */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-border shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=72"
                  alt="Civil engineering team reviewing construction quality on site"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Our Story
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Designed like an architecture studio, executed like an engineering firm.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-dark">
                Too often, homeowners in Bangalore are forced to act as full-time project managers—mediating between designers, masons, plumbers, and electricians while worrying about material quality and hidden costs.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-dark">
                We unified architecture, structural engineering, civil contracting, MEP, and interior finishing under one roof so your experience is calm, predictable, and transparent.
              </p>

              <div className="mt-8 grid gap-6 border-t border-cream-border pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    To make turnkey construction in Bangalore transparent, schedule-driven, and stress-free through rigorous site engineering.
                  </p>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    To be Bangalore’s most trusted neighborhood builder—known for structures that age gracefully for decades.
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
              Core Values &amp; Quality Approach
            </h2>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <RevealItem key={v.title}>
                  <div className="h-full rounded-2xl border border-cream-border bg-white p-6 shadow-xs">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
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
        </div>
      </section>

      {/* Milestones & Team Placeholders */}
      <section className="bg-charcoal py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Milestones (Editable Placeholders)
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-cream">
                  Our Journey
                </h2>
                <div className="mt-8 space-y-6 border-l border-white/15 pl-6">
                  {milestones.map((m) => (
                    <div key={m.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent"
                      />
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {m.year}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-cream">
                        {m.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-cream/75">{m.description}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Leadership (Editable Placeholders)
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-cream">
                  The Engineering &amp; Design Team
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                  {teamPlaceholders.map((member) => (
                    <div
                      key={member.role}
                      className="rounded-2xl border border-white/10 bg-charcoal-light p-6"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 font-serif text-lg font-semibold text-accent">
                        GB
                      </div>
                      <h3 className="mt-4 font-sans text-base font-semibold text-cream">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-accent">
                        {member.role}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-cream/70">
                        {member.bio}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/process"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    See our 6-stage quality process
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
