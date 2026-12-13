export const homeTrustItems = [
  "25 Years of Hands-On Experience",
  "Serving All of Bangalore",
  "Neat Finishing. Sound Quality.",
  "Stage-Wise Payments",
  "Regular WhatsApp Updates",
] as const;

export const homeServicesCards = [
  {
    title: "Turnkey & New Home Construction",
    description:
      "Plot in. Keys out. Once your plans are approved, we take responsibility for the full build—civil work, plumbing, electrical, waterproofing, painting and finishing. Material brands are agreed in writing before work starts.",
    cta: "Explore Home Construction",
    href: "/services/residential-construction",
  },
  {
    title: "Home Renovation",
    description:
      "Thoughtful renovation, structural repair and finishing works for existing homes across Bangalore, executed cleanly around your property.",
    cta: "Explore Renovation",
    href: "/services/renovation-remodeling",
  },
  {
    title: "Commercial Construction",
    description:
      "Practical, durable construction for offices, retail spaces, clinics and commercial properties across Bangalore.",
    cta: "Explore Commercial Construction",
    href: "/services/commercial-construction",
  },
  {
    title: "Waterproofing",
    description:
      "Thorough terrace, roof, bathroom and sump waterproofing to protect your property from monsoon leaks and dampness.",
    cta: "Explore Waterproofing",
    href: "/services/renovation-remodeling",
  },
  {
    title: "Roof & Terrace Heat-Proofing",
    description:
      "Practical roof and terrace heat-proofing to reduce indoor heat buildup and improve everyday comfort.",
    cta: "Explore Heat-Proofing",
    href: "/services/renovation-remodeling",
  },
  {
    title: "Painting",
    description:
      "Interior and exterior painting carried out with proper surface preparation, primer and weather-resistant coats.",
    cta: "Explore Painting",
    href: "/services/interior-finishing",
  },
  {
    title: "Plumbing",
    description:
      "Concealed water lines, drainage routing and fixture installation executed cleanly for residential and commercial properties.",
    cta: "Explore Plumbing",
    href: "/services/plumbing-services",
  },
  {
    title: "Electrical",
    description:
      "Safe electrical wiring, earthing, distribution boards and upgrades for new builds and renovation projects.",
    cta: "Explore Electrical",
    href: "/services/electrical-services",
  },
] as const;

export const homeDifferentiators = [
  {
    title: "No Surprise Bills",
    description:
      "Itemised estimate and material list in writing before work begins.",
    icon: "FileText",
  },
  {
    title: "We Build What's Behind the Walls Too",
    description:
      "Pipes, conduits, waterproofing and steel get the same care as the tiles.",
    icon: "ShieldCheck",
  },
  {
    title: "Updates Without Chasing",
    description:
      "Regular photo updates on WhatsApp, even if you live across town or overseas.",
    icon: "MessageCircle",
  },
  {
    title: "One Team, One Point of Contact",
    description:
      "Clear accountability across civil, plumbing, electrical and painting work.",
    icon: "Users",
  },
  {
    title: "Built for Bangalore Conditions",
    description:
      "Monsoon drainage, summer roof heat and hard-water plumbing are planned for from the start.",
    icon: "CloudRain",
  },
  {
    title: "Quality We Won't Compromise On",
    description:
      "We use proper materials and careful workmanship because shortcuts cost more later.",
    icon: "Award",
  },
] as const;

export const homeProcessSteps = [
  {
    step: "01",
    title: "Site Visit & Brief",
    description:
      "We visit your plot or property and understand what you want to build.",
  },
  {
    step: "02",
    title: "Plan & Scope Lock",
    description:
      "We go through your drawings with you and list every material and specification in writing before work starts.",
  },
  {
    step: "03",
    title: "Estimate & Schedule",
    description:
      "You get an itemised estimate and a stage-by-stage schedule. Construction starts once your approved plans are in hand.",
  },
  {
    step: "04",
    title: "Civil & Behind-the-Wall Work",
    description:
      "Foundation, structure, waterproofing, plumbing and electrical go in, with regular photo updates.",
  },
  {
    step: "05",
    title: "Finishing & Snag Check",
    description:
      "Flooring, painting, joinery and fixtures are completed and checked room by room.",
  },
  {
    step: "06",
    title: "Key Handover",
    description: "We walk you through the finished home and hand over the keys.",
  },
] as const;

// PENDING OWNER CONFIRMATION — kept empty until verified client testimonials are supplied
export const homeTestimonials: Array<{
  quote: string;
  name: string;
  project: string;
}> = [];

export const homeFaqs = [
  {
    question: 'What does "turnkey home construction" include?',
    answer:
      "We take responsibility for the full build once your plans are approved: civil work, plumbing, electrical, waterproofing, painting and finishing, so you deal with one team rather than coordinating multiple contractors.",
  },
  {
    question: "How do I know the cost will not increase midway?",
    answer:
      "Before work starts you receive an itemised estimate and a written list of materials and brands. Any changes you request later are priced and approved by you before we carry them out.",
  },
  {
    question: "How do payments work?",
    answer:
      "Payments are linked to completed stages of work, not to calendar dates, so you pay as visible progress happens on site.",
  },
  {
    question: "How will I track progress if I cannot visit daily?",
    answer: "We send regular photo and progress updates on WhatsApp.",
  },
  {
    question: "Do you take up renovations and repairs too?",
    answer:
      "Yes. We handle home renovations, waterproofing, roof and terrace heat-proofing, painting, plumbing and electrical work across Bangalore.",
  },
  {
    question: "Do you handle BBMP or BDA plan approvals?",
    answer:
      "No. Plan sanction is arranged by the owner. Once you have approved plans in hand, we take it from there.",
  },
  {
    // PENDING OWNER CONFIRMATION
    question: "What happens if something needs fixing after handover?",
    answer:
      "Reach out to us and we will discuss it. Our team can advise on the best way to resolve it.",
  },
];
