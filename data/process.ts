export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  clientInvolvement: string;
}

export const processStages: ProcessStage[] = [
  {
    step: "01",
    title: "Consultation & Site Visit",
    duration: "Week 1",
    summary:
      "We meet at your plot or our Indiranagar studio to understand your family's lifestyle, functional needs, budget comfort, and timeline.",
    deliverables: [
      "On-site plot & road-access evaluation",
      "Setback, orientation, and daylight assessment",
      "Preliminary budget band & timeline roadmap",
    ],
    clientInvolvement: "Share plot documents, rough requirements, and inspiration references.",
  },
  {
    step: "02",
    title: "Design & Planning",
    duration: "Weeks 2–5",
    summary:
      "Our architects and structural engineers craft Vastu-friendly floor plans, 3D elevations, and coordinated MEP layouts.",
    deliverables: [
      "2D architectural floor plans with furniture layouts",
      "Photorealistic 3D exterior elevation views",
      "Soil bearing test & structural RCC framing design",
    ],
    clientInvolvement: "Review iterations and sign off on your final floor plan and facade.",
  },
  {
    step: "03",
    title: "Approvals & Estimation",
    duration: "Weeks 6–8",
    summary:
      "Every brick, steel bar, pipe, and tile brand is itemized in a transparent Bill of Quantities alongside statutory plan sanction support.",
    deliverables: [
      "Itemized BOQ with zero hidden allowances",
      "BBMP / BDA / local authority plan sanction coordination",
      "Milestone-linked construction schedule & agreement",
    ],
    clientInvolvement: "Approve material brands, milestone schedule, and turnkey agreement.",
  },
  {
    step: "04",
    title: "Turnkey Construction",
    duration: "Months 3–10 (Scope Dependent)",
    summary:
      "A dedicated site engineer supervises excavation, RCC framing, masonry, plastering, waterproofing, and concealed MEP with weekly photo updates.",
    deliverables: [
      "Foundation, plinth, and RCC structural execution",
      "Brickwork/blockwork, plastering & concealed MEP",
      "Weekly WhatsApp/email progress reports & site walk-throughs",
    ],
    clientInvolvement: "Join milestone stage walk-throughs and select finishing shades.",
  },
  {
    step: "05",
    title: "Quality Checks & Finishing",
    duration: "Final 6–8 Weeks",
    summary:
      "Multi-point engineering checklists verify concrete curing, plumbing pressure, electrical insulation, tile levelness, and paint finish.",
    deliverables: [
      "Hydrostatic plumbing & megger electrical test logs",
      "Terrace and wet-area ponding waterproofing tests",
      "Flooring, joinery, kitchen, and low-VOC painting",
    ],
    clientInvolvement: "Conduct a joint snag-list walk-through with our project lead.",
  },
  {
    step: "06",
    title: "Handover & Support",
    duration: "Completion & Beyond",
    summary:
      "We hand over a deep-cleaned home along with as-built plumbing/electrical drawings, warranty cards, and post-handover maintenance support.",
    deliverables: [
      "As-built MEP & structural documentation dossier",
      "Manufacturer warranties for fittings & equipment",
      "Post-handover defect-liability support",
    ],
    clientInvolvement: "Move in with complete documentation and direct support access.",
  },
];
