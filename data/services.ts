export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  whatsIncluded: string[];
  processSteps: ServiceProcessStep[];
  benefits: string[];
  faqs: ServiceFaq[];
  relatedProjectSlugs: string[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "residential-construction",
    title: "Residential Construction in Bangalore",
    shortTitle: "Residential Construction",
    tagline: "Custom independent homes engineered for Bangalore's climate and urban plots.",
    summary:
      "End-to-end turnkey home construction from architectural concept and BBMP/BDA approvals to structural execution and final handover.",
    heroDescription:
      "We design and build bespoke independent homes across Bangalore with fixed-milestone schedules, IS-code structural standards, and complete cost transparency.",
    metaTitle: "Residential Construction in Bangalore | Turnkey Home Builders",
    metaDescription:
      "Trusted residential construction in Bangalore. Gowin Buildworks delivers custom turnkey homes with transparent BOQ pricing, dedicated site engineers, and on-time handover.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern independent residential home constructed in Bangalore",
    whatsIncluded: [
      "Architectural floor plans, 3D elevation renders, and structural engineering drawings",
      "Soil testing, foundation design, and RCC framed structure using branded steel and cement",
      "Complete masonry, plastering, waterproofing, and thermal-comfort detailing",
      "Concealed plumbing, electrical, rainwater harvesting, and sump/overhead tank works",
      "Flooring, door-window joinery, kitchen cabinetry, painting, and external compound works",
      "Weekly progress reports, material batch verification, and dedicated site engineer oversight",
    ],
    processSteps: [
      {
        title: "Plot Assessment & Brief",
        description:
          "Site visit, setback analysis, soil bearing check, and family lifestyle requirements mapping.",
      },
      {
        title: "Architecture & Structural Design",
        description:
          "Vastu-compliant layouts, natural ventilation planning, and seismic-compliant structural drawings.",
      },
      {
        title: "BOQ & Plan Sanction",
        description:
          "Itemized bill of quantities with brand specifications and municipal plan approval coordination.",
      },
      {
        title: "Turnkey Execution & Handover",
        description:
          "Stage-wise construction, multi-point quality checklists, and deep-cleaned key handover.",
      },
    ],
    benefits: [
      "Single-point accountability from excavation to handover",
      "Itemized material specifications locked before site work begins",
      "Dedicated civil engineer stationed for quality and curing discipline",
      "Post-handover defect-liability support for peace of mind",
    ],
    faqs: [
      {
        question: "What does turnkey residential construction include?",
        answer:
          "Turnkey construction covers architectural design, structural engineering, material procurement, civil construction, plumbing, electrical, waterproofing, flooring, painting, and final finishing under one unified contract.",
      },
      {
        question: "How do you ensure material quality on site?",
        answer:
          "Every package specifies exact brands for cement, reinforcement steel, blocks, pipes, and wiring upfront. Our site engineers verify batch challans, conduct cube tests for concrete, and share photographic logs with you.",
      },
      {
        question: "Can we customize the floor plan and facade?",
        answer:
          "Yes. Every Gowin Buildworks home is designed around your plot dimensions, sunlight orientation, and family needs rather than a rigid template.",
      },
    ],
    relatedProjectSlugs: ["indiranagar-courtyard-residence", "jp-nagar-contemporary-home"],
  },
  {
    slug: "commercial-construction",
    title: "Commercial Construction in Bangalore",
    shortTitle: "Commercial Construction",
    tagline: "Functional, durable commercial spaces built for long-term operational value.",
    summary:
      "Turnkey execution for retail showrooms, boutique offices, clinics, and mixed-use commercial buildings across Bangalore.",
    heroDescription:
      "From high-load structural grids and fire-safety compliance to sleek facade glazing and MEP integration, we deliver commercial spaces ready for business.",
    metaTitle: "Commercial Construction Company in Bangalore",
    metaDescription:
      "Commercial construction in Bangalore for offices, retail spaces, and clinics. Engineered structures, MEP integration, and schedule-driven turnkey delivery.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern commercial building facade in Bangalore",
    whatsIncluded: [
      "Commercial space planning, structural grid engineering, and parking layout optimization",
      "High-grade RCC structure designed for commercial live loads and flexible spans",
      "ACP, toughened glass, stone cladding, and weather-resistant exterior facades",
      "Three-phase electrical distribution, DG backup integration, and HVAC ducting provisions",
      "Fire-safety provisions, accessible washrooms, and utility shaft detailing",
      "Commercial-grade vitrified/granite flooring and acoustic ceiling readiness",
    ],
    processSteps: [
      {
        title: "Feasibility & Code Review",
        description:
          "Zoning, FAR, parking, and fire-norm assessment tailored to your commercial plot.",
      },
      {
        title: "Structural & MEP Engineering",
        description:
          "Column-free span optimization alongside integrated electrical, plumbing, and HVAC routing.",
      },
      {
        title: "Milestone Scheduling",
        description:
          "CPM-tracked execution calendar built to minimize time-to-lease or time-to-launch.",
      },
      {
        title: "Testing & Commissioning",
        description:
          "Load testing, earthing verification, pressure checks, and compliance documentation.",
      },
    ],
    benefits: [
      "Predictable timelines aligned with your business launch or leasing schedule",
      "Heavy-duty MEP infrastructure engineered for high daily footfall",
      "Clean, modern facades that elevate tenant and customer perception",
      "Transparent milestone billing linked to verified site progress",
    ],
    faqs: [
      {
        question: "What types of commercial projects do you undertake?",
        answer:
          "We build boutique office buildings, retail showrooms, diagnostic clinics, educational spaces, and commercial-cum-residential properties across Bangalore.",
      },
      {
        question: "Do you handle commercial MEP and power backup readiness?",
        answer:
          "Yes, our scope includes three-phase load planning, UPS/DG changeover provisions, structured cabling conduits, and commercial plumbing systems.",
      },
    ],
    relatedProjectSlugs: ["hsr-boutique-commercial-hub", "whitefield-studio-office"],
  },
  {
    slug: "renovation-remodeling",
    title: "Home Renovation & Remodeling in Bangalore",
    shortTitle: "Renovation & Remodeling",
    tagline: "Transform aging homes into bright, structurally sound contemporary spaces.",
    summary:
      "Structural strengthening, layout reconfiguration, waterproofing, and complete aesthetic upgrades for existing Bangalore homes.",
    heroDescription:
      "Whether opening up cramped rooms, upgrading decades-old plumbing and wiring, or modernizing facades, we execute clean, well-managed renovations.",
    metaTitle: "Home Renovation & Remodeling in Bangalore",
    metaDescription:
      "Complete home renovation in Bangalore. Structural remodeling, kitchen and bathroom upgrades, waterproofing, and facade makeovers by Gowin Buildworks.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Renovated modern living room interior in Bangalore",
    whatsIncluded: [
      "Structural condition audit before any wall demolition or opening modification",
      "Controlled dismantling, debris management, and structural steel/RCC retrofitting",
      "Complete replacement of corroded GI/old pipes with CPVC/UPVC pressure-tested lines",
      "Full electrical rewiring with MCB/RCCB safety protection and modular switches",
      "Terrace and bathroom chemical waterproofing with ponding tests",
      "New flooring, modular kitchen remodeling, wardrobe upgrades, and exterior repainting",
    ],
    processSteps: [
      {
        title: "Site Audit & Structural Check",
        description:
          "Inspecting load-bearing walls, dampness sources, and existing utility lines.",
      },
      {
        title: "Re-design & Scope Lock",
        description:
          "3D visualization of the renewed layout and an itemized renovation estimate.",
      },
      {
        title: "Protected Execution",
        description:
          "Dust-controlled dismantling, structural work, and fresh MEP installation.",
      },
      {
        title: "Finishing & Deep Clean",
        description:
          "Tiling, carpentry, lighting, painting, and thorough post-renovation cleanup.",
      },
    ],
    benefits: [
      "Safe structural modifications overseen by civil engineers",
      "Permanent fixes for seepage, dampness, and voltage fluctuations",
      "Minimal disruption to neighboring residences in dense Bangalore layouts",
      "Dramatic improvement in natural light, storage, and property value",
    ],
    faqs: [
      {
        question: "Can we remove internal walls during a renovation?",
        answer:
          "Only after our structural engineer inspects the framing. Where load-bearing members exist, we design proper steel or RCC beam transfers before any opening is made.",
      },
      {
        question: "How long does a full home renovation take?",
        answer:
          "Cosmetic and MEP upgrades typically take 8–12 weeks, while structural remodeling takes 3–6 months depending on scope and site access.",
      },
    ],
    relatedProjectSlugs: ["koramangala-villa-transformation", "indiranagar-courtyard-residence"],
  },
  {
    slug: "plumbing-services",
    title: "Plumbing Contractors & Services in Bangalore",
    shortTitle: "Plumbing Services",
    tagline: "Leak-free, pressure-tested water supply, drainage, and rainwater systems.",
    summary:
      "Engineered residential and commercial plumbing installations, hydro-pneumatic systems, solar/heat-pump piping, and rainwater harvesting.",
    heroDescription:
      "Hidden pipe leaks cause the most expensive long-term building damage. Our plumbing teams execute pressure-tested concealed lines built for decades of trouble-free use.",
    metaTitle: "Plumbing Contractors in Bangalore | Residential & Commercial",
    metaDescription:
      "Reliable plumbing contractors in Bangalore for new builds and renovations. CPVC/UPVC piping, hydro-pneumatic pumps, rainwater harvesting, and sanitaryware fitting.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern bathroom with precision concealed plumbing and fixtures",
    whatsIncluded: [
      "Concealed hot and cold water lines using insulated CPVC/PPR piping",
      "Separate grey-water and soil-waste UPVC/SWR drainage stacks with proper slope",
      "Hydro-pneumatic pressure booster pump and overhead/sump tank piping",
      "Solar water heater and heat-pump circulation loops",
      "Bangalore-compliant rainwater harvesting filtration and recharge pit integration",
      "Hydrostatic pressure testing of every concealed line prior to wall plastering",
    ],
    processSteps: [
      {
        title: "Hydraulic Layout Design",
        description:
          "Mapping fixture points, pipe diameters, shaft locations, and drainage gradients.",
      },
      {
        title: "Core & Sleeve Provision",
        description:
          "Planning slab sleeves during RCC work to avoid post-casting core cutting.",
      },
      {
        title: "Piping & Pressure Testing",
        description:
          "Installing lines and holding hydrostatic test pressure to verify zero leaks.",
      },
      {
        title: "Fixture Commissioning",
        description:
          "Installing concealed cisterns, diverters, and sanitaryware after tiling.",
      },
    ],
    benefits: [
      "Mandatory hydrostatic pressure testing before closing walls",
      "Balanced water pressure across all bathrooms simultaneously",
      "Odor-free traps, cleanout access, and easy maintenance shafts",
      "Water-efficient fixtures and rainwater recharge compliance",
    ],
    faqs: [
      {
        question: "Do you pressure-test concealed plumbing before tiling?",
        answer:
          "Yes. Every concealed hot and cold line is pressurized and monitored before plastering and tiling begin, ensuring zero hidden joint failures.",
      },
      {
        question: "Do you install rainwater harvesting systems?",
        answer:
          "Yes, we design and build roof-water filtration and recharge pits in line with BWSSB guidelines for Bangalore plots.",
      },
    ],
    relatedProjectSlugs: ["jp-nagar-contemporary-home", "koramangala-villa-transformation"],
  },
  {
    slug: "electrical-services",
    title: "Electrical Contractors & Services in Bangalore",
    shortTitle: "Electrical Services",
    tagline: "Safe, load-balanced electrical systems with modern automation readiness.",
    summary:
      "Complete residential and commercial electrical contracting: load calculation, concealed conduiting, earthing, DB dressing, and smart lighting.",
    heroDescription:
      "From BESCOM coordination and chemical earthing to clean distribution board dressing and EV-charger readiness, we wire buildings to strict safety standards.",
    metaTitle: "Electrical Contractors in Bangalore | Safe Turnkey Wiring",
    metaDescription:
      "Licensed electrical contractors in Bangalore for residential and commercial buildings. Concealed wiring, earthing, DB panels, and smart home readiness.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Precision electrical distribution and modern architectural lighting",
    whatsIncluded: [
      "Room-by-room electrical load calculation and circuit segregation",
      "FRLS copper wiring in heavy-gauge PVC conduits laid during slab and wall stages",
      "Dedicated circuits for ACs, geysers, kitchen appliances, and EV charging points",
      "RCCB/ELCB shock protection, surge protection devices (SPD), and MCB distribution boards",
      "Dedicated copper/chemical earthing pits with resistance verification",
      "Inverter/UPS/DG changeover wiring and smart-switch neutral-wire provisions",
    ],
    processSteps: [
      {
        title: "Electrical & Lighting Plan",
        description:
          "Coordinating switchboard heights, furniture layouts, and appliance loads.",
      },
      {
        title: "Slab Conduiting & Wall Chasing",
        description:
          "Laying conduits cleanly before concrete pours and chasing walls with precision.",
      },
      {
        title: "Wire Pulling & DB Dressing",
        description:
          "Color-coded phase/neutral/earth wiring with neatly labeled distribution panels.",
      },
      {
        title: "Megger Testing & Handover",
        description:
          "Insulation resistance, polarity, and earthing tests before energizing fixtures.",
      },
    ],
    benefits: [
      "Zero-compromise fire-retardant (FRLS) cabling and RCCB protection",
      "Future-ready EV charging and home automation conduit provisions",
      "Clean, documented circuit diagrams for effortless future maintenance",
      "Balanced three-phase load distribution preventing tripping issues",
    ],
    faqs: [
      {
        question: "Do you provide EV charger and solar inverter provisions?",
        answer:
          "Yes, we include dedicated parking EV charging conduits and rooftop solar/inverter cabling routes as standard best practice.",
      },
      {
        question: "How do you prevent electrical hazards and frequent tripping?",
        answer:
          "We separate lighting and power circuits, size wires strictly to load, install RCCBs for leakage protection, and test insulation resistance before handover.",
      },
    ],
    relatedProjectSlugs: ["hsr-boutique-commercial-hub", "whitefield-studio-office"],
  },
  {
    slug: "interior-finishing",
    title: "Interior & Architectural Finishing in Bangalore",
    shortTitle: "Interior & Finishing",
    tagline: "Warm, tactile interiors crafted to complement the architecture of your space.",
    summary:
      "Bespoke modular kitchens, wardrobes, false ceilings, stone cladding, custom joinery, and architectural lighting.",
    heroDescription:
      "Great architecture deserves equally thoughtful interiors. Our finishing team delivers seamless carpentry, stone work, and lighting that feel cohesive from day one.",
    metaTitle: "Interior & Finishing Services in Bangalore | Gowin Buildworks",
    metaDescription:
      "Turnkey interior and architectural finishing in Bangalore. Custom kitchens, wardrobes, stone flooring, false ceilings, and lighting integrated with construction.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Architectural interior finishing with warm wood and stone textures",
    whatsIncluded: [
      "2D/3D interior mood boards, material palettes, and lighting concepts",
      "BWP-grade marine ply modular kitchens with soft-close hardware and quartz/granite counters",
      "Floor-to-ceiling wardrobes, vanity units, TV consoles, and study joinery",
      "Gypsum and wood-accent false ceilings with recessed cove and spot lighting",
      "Italian marble, large-format vitrified tiling, and natural wood/engineered flooring",
      "Low-VOC interior emulsions, texture walls, and custom metal/glass partitions",
    ],
    processSteps: [
      {
        title: "Material & Mood Curation",
        description:
          "Selecting laminates, veneers, stones, hardware, and lighting temperatures together.",
      },
      {
        title: "Detailed Shop Drawings",
        description:
          "Millimeter-accurate joinery drawings coordinated with electrical and plumbing points.",
      },
      {
        title: "Factory & Site Execution",
        description:
          "Precision edge-banded modules paired with skilled on-site carpentry and stone laying.",
      },
      {
        title: "Styling & Quality Snag Check",
        description:
          "Alignment checks on hinges, grout lines, paint finish, and lighting scenes.",
      },
    ],
    benefits: [
      "Seamless coordination between civil construction and interior carpentry",
      "Moisture-resistant BWP plywood and branded hardware built for longevity",
      "No awkward electrical or plumbing clashes behind cabinets",
      "Cohesive architectural aesthetic across exterior and interior",
    ],
    faqs: [
      {
        question: "Why combine interiors with turnkey construction?",
        answer:
          "When one team handles both structure and interiors, false ceilings, concealed lights, plumbing points, and cabinetry align perfectly without rework or chiseling.",
      },
      {
        question: "What materials do you use for kitchens and wet areas?",
        answer:
          "We recommend BWP (Boiling Water Proof) plywood for kitchen carcasses and washroom vanities, paired with soft-close branded hardware and durable stone countertops.",
      },
    ],
    relatedProjectSlugs: ["indiranagar-courtyard-residence", "koramangala-villa-transformation"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
