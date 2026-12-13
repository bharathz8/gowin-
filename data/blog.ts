export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  sections: BlogSection[];
  relatedServiceSlug: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "cost-of-building-a-house-in-bangalore",
    title: "Cost of Building a House in Bangalore: What Drives Your Budget",
    excerpt:
      "A transparent breakdown of structural, material, MEP, and finishing cost drivers for independent home construction in Bangalore.",
    category: "Cost & Budgeting",
    author: "Gowin Buildworks",
    publishedAt: "2026-01-15",
    readingTime: "6 min read",
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=72",
    coverAlt: "Architectural cost planning and blueprints for a Bangalore home",
    metaTitle: "Cost of Building a House in Bangalore | 2026 Planning Guide",
    metaDescription:
      "Understand the real cost of building a house in Bangalore—foundation, RCC structure, plumbing, electrical, and finishing specifications explained clearly.",
    relatedServiceSlug: "residential-construction",
    sections: [
      {
        heading: "Why Per-Square-Foot Quotes Vary Widely",
        paragraphs: [
          "When homeowners request quotes from building contractors in Bangalore, they often see dramatic differences per square foot. Those differences rarely come from labor alone—they come from what is included or excluded in the fine print.",
          "A truly comparable estimate must be built on an itemized Bill of Quantities (BOQ) that states exact brands for cement, reinforcement steel, blocks, waterproofing, plumbing pipes, electrical cables, and tile/sanitaryware allowances.",
        ],
      },
      {
        heading: "Primary Cost Drivers on a Bangalore Plot",
        paragraphs: [
          "Beyond standard built-up area, four site-specific factors influence your final construction budget:",
        ],
        bullets: [
          "Soil bearing capacity & foundation depth: Soft clay or filled-up soil near lake zones requires deeper footings or heavier plinth beams.",
          "Structural span & architectural design: Cantilevers, double-height volumes, and large glazed openings require additional steel reinforcement.",
          "MEP & utility infrastructure: Underground water sump capacity, rainwater recharge pits, hydro-pneumatic pumps, and EV/solar provisions.",
          "Interior & facade finishes: Natural stone, custom timber louvers, and BWP marine-ply modular joinery versus standard finishes.",
        ],
      },
      {
        heading: "How to Prevent Mid-Project Budget Overruns",
        paragraphs: [
          "Freeze your architectural floor plans, electrical point layouts, and material brand matrix before excavation begins. Mid-construction layout changes are the single biggest cause of cost and schedule slippage.",
        ],
      },
    ],
  },
  {
    slug: "turnkey-vs-contractor-based-construction",
    title: "Turnkey vs Contractor-Based Construction: Which Fits Your Plot?",
    excerpt:
      "Comparing single-point turnkey home construction against labor-only or item-rate contracting in Bangalore.",
    category: "Planning & Strategy",
    author: "Gowin Buildworks",
    publishedAt: "2026-01-28",
    readingTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=72",
    coverAlt: "Turnkey construction site supervision in Bangalore",
    metaTitle: "Turnkey vs Contractor-Based Construction in Bangalore",
    metaDescription:
      "Compare turnkey home construction vs traditional contractor-based building in Bangalore across cost certainty, supervision, quality, and timeline.",
    relatedServiceSlug: "residential-construction",
    sections: [
      {
        heading: "What Labor-Only or Split Contracting Involves",
        paragraphs: [
          "In a traditional split-contract model, the homeowner hires an architect separately, engages a civil labor contractor, purchases steel, cement, sand, and aggregates independently, and coordinates plumbers, electricians, and painters one by one.",
          "While this can look flexible on paper, it shifts full procurement, curing supervision, and schedule coordination onto the homeowner—often leading to delays when one trade waits for another.",
        ],
      },
      {
        heading: "How Turnkey Home Construction Works",
        paragraphs: [
          "With turnkey home construction in Bangalore, one contractor team takes unified responsibility once your approved plans are in hand—handling civil structure, waterproofing, plumbing, electrical, painting, and finishing.",
        ],
        bullets: [
          "Single-point accountability: No finger-pointing between architect, structural engineer, and site mason.",
          "Locked milestone schedules: Material procurement is synchronized with site progress.",
          "Documented quality testing: Concrete cube tests, hydrostatic plumbing checks, and electrical megger tests are built into the workflow.",
        ],
      },
      {
        heading: "Making the Right Choice",
        paragraphs: [
          "If you have full-time availability and construction procurement experience, split contracting can work. For busy professionals, families, and NRI plot owners, turnkey execution delivers far greater predictability and peace of mind.",
        ],
      },
    ],
  },
  {
    slug: "approvals-needed-for-home-construction-in-bangalore",
    title: "Approvals Needed for Home Construction in Bangalore",
    excerpt:
      "A practical checklist of Khata, building plan sanction, and utility connections required before building in Bengaluru.",
    category: "Approvals & Compliance",
    author: "Gowin Buildworks",
    publishedAt: "2026-02-05",
    readingTime: "6 min read",
    coverImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=72",
    coverAlt: "Urban architecture and compliant building development in Bangalore",
    metaTitle: "Approvals Needed for Home Construction in Bangalore",
    metaDescription:
      "Essential documents and statutory approvals needed before starting home construction in Bangalore: A-Khata, BBMP/BDA plan sanction, BESCOM, and BWSSB.",
    relatedServiceSlug: "residential-construction",
    sections: [
      {
        heading: "1. Title, Khata & Tax Readiness",
        paragraphs: [
          "Before submitting architectural drawings for sanction, ensure your property documentation is current. Depending on your plot's jurisdiction, you will need your registered Sale Deed, up-to-date property tax receipts, Encumbrance Certificate (EC), and A-Khata / e-Khata.",
        ],
      },
      {
        heading: "2. Building Plan Sanction (Arranged by the Owner)",
        paragraphs: [
          "Before construction begins, the property owner arranges building plan sanction (through BBMP, BDA, or the applicable local authority) showing plot boundaries, road width, setbacks, parking layout, and rainwater harvesting provisions in accordance with Bangalore's Zoning Regulations and Building Bye-Laws. Once your approved plans are in hand, Gowin Buildworks begins site execution.",
        ],
        bullets: [
          "Verify accurate road-width measurements and setback margins on site.",
          "Include mandatory rainwater harvesting and solar water heating provisions in the sanction set.",
          "Secure commencement clearance before excavating foundation trenches.",
        ],
      },
      {
        heading: "3. Utility Connections: BESCOM & BWSSB",
        paragraphs: [
          "During construction, you will apply for a temporary construction power connection through BESCOM, transitioning to a permanent sanctioned load upon completion alongside BWSSB water/sanitary connections where municipal lines exist.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
