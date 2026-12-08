export type ProjectCategory = "Residential" | "Commercial" | "Renovation";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  areaSlug: string;
  plotSize: string;
  builtUpArea: string;
  scope: string;
  year: string;
  summary: string;
  description: string[];
  highlights: string[];
  coverImage: string;
  coverAlt: string;
  gallery: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "indiranagar-courtyard-residence",
    title: "Indiranagar Courtyard Residence",
    category: "Residential",
    location: "Indiranagar, Bangalore",
    areaSlug: "hsr-layout",
    plotSize: "40 × 60 ft (2,400 sq. ft.)",
    builtUpArea: "3,850 sq. ft. (Placeholder)",
    scope: "Architecture, Turnkey Civil, MEP & Interiors",
    year: "2025 (Placeholder)",
    summary:
      "A sunlit contemporary family residence organized around a double-height central skylight court and natural teak louvers.",
    description: [
      "Designed for a multi-generational family in East Bangalore, this residence prioritizes cross-ventilation, privacy from the street, and abundant natural daylight.",
      "Our team managed the entire turnkey lifecycle—from soil testing and structural framing to custom stone cladding, rainwater harvesting, and bespoke interior joinery.",
    ],
    highlights: [
      "Central daylight court for passive cooling",
      "Exposed concrete & natural granite facade",
      "Full rainwater recharge & solar hot-water loop",
      "BWP marine-ply modular kitchen & custom wardrobes",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Indiranagar Courtyard Residence modern exterior in Bangalore",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
        alt: "Front architectural elevation with warm lighting",
        caption: "Street facade with cantilevered shading and warm timber accents",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        alt: "Open-plan living and dining space with natural light",
        caption: "Living and dining volume opening toward the landscaped court",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85",
        alt: "Minimalist kitchen and breakfast island",
        caption: "Custom kitchen with quartz island and concealed appliance bay",
      },
    ],
  },
  {
    slug: "jp-nagar-contemporary-home",
    title: "JP Nagar Contemporary Home",
    category: "Residential",
    location: "JP Nagar, Bangalore",
    areaSlug: "jp-nagar",
    plotSize: "30 × 40 ft (1,200 sq. ft.)",
    builtUpArea: "2,200 sq. ft. (Placeholder)",
    scope: "Turnkey Residential Construction & Plumbing/Electrical",
    year: "2025 (Placeholder)",
    summary:
      "Smart space-efficient design on a 30×40 urban plot featuring clean geometric lines, ventilated shafts, and zero wasted corridors.",
    description: [
      "Urban 30×40 plots in South Bangalore demand disciplined planning so rooms never feel cramped or dark. We positioned utility and staircase cores strategically to maximize living space.",
      "Every concealed plumbing and electrical run was pressure-tested and documented prior to finishing, ensuring effortless long-term upkeep.",
    ],
    highlights: [
      "Optimized 30×40 plot layout with zero dead space",
      "Weather-shield exterior texture & pergolas",
      "Hydro-pneumatic water pressure system",
      "EV charging point in covered parking",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "JP Nagar Contemporary Home exterior architecture",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
        alt: "Contemporary residence facade at dusk",
        caption: "Clean architectural lines tailored for a 30×40 Bangalore plot",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        alt: "Bright living room with recessed lighting",
        caption: "Living lounge with warm oak textures and recessed cove lighting",
      },
    ],
  },
  {
    slug: "hsr-boutique-commercial-hub",
    title: "HSR Boutique Commercial Hub",
    category: "Commercial",
    location: "HSR Layout, Bangalore",
    areaSlug: "hsr-layout",
    plotSize: "50 × 80 ft (4,000 sq. ft.)",
    builtUpArea: "7,400 sq. ft. (Placeholder)",
    scope: "Commercial Civil, Facade Glazing & MEP",
    year: "2024 (Placeholder)",
    summary:
      "A high-visibility commercial studio and retail building with column-free spans, toughened glass glazing, and three-phase MEP.",
    description: [
      "Built for a mix of flagship retail and design studio offices in HSR Layout, this project required wide unobstructed spans and a crisp, timeless facade.",
      "Our engineering team coordinated structural steel-reinforced slabs, acoustic-ready ceilings, DG backup routing, and energy-efficient glazing.",
    ],
    highlights: [
      "Wide-span structural grid for flexible interiors",
      "Double-glazed acoustic facade panels",
      "Complete 3-phase electrical & DG changeover",
      "Dedicated service shaft for easy tenant fit-outs",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "HSR Boutique Commercial Hub glass and concrete facade",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
        alt: "Modern commercial exterior",
        caption: "Architectural glass and dark aluminum louver facade",
      },
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        alt: "Modern commercial office interior",
        caption: "Open-plan studio workspace with natural daylighting",
      },
    ],
  },
  {
    slug: "whitefield-studio-office",
    title: "Whitefield Studio & Experience Centre",
    category: "Commercial",
    location: "Whitefield, Bangalore",
    areaSlug: "whitefield",
    plotSize: "60 × 40 ft (2,400 sq. ft.)",
    builtUpArea: "4,100 sq. ft. (Placeholder)",
    scope: "Commercial Turnkey Build & Electrical Systems",
    year: "2024 (Placeholder)",
    summary:
      "A modern office and client experience centre in Whitefield combining industrial exposed ceilings with warm timber finishes.",
    description: [
      "Located near Whitefield's IT corridor, this workspace was delivered on a tight commercial timeline with integrated networking conduits, conference acoustics, and low-glare task lighting.",
    ],
    highlights: [
      "Exposed soffit ceiling with linear architectural lighting",
      "Structured power & data floor boxes",
      "Accessible washrooms and pantry core",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Whitefield Studio and Experience Centre interior",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        alt: "Minimalist commercial studio space",
        caption: "Collaborative studio zone with acoustic baffles and daylight",
      },
    ],
  },
  {
    slug: "koramangala-villa-transformation",
    title: "Koramangala Villa Transformation",
    category: "Renovation",
    location: "Koramangala, Bangalore",
    areaSlug: "sarjapur-road",
    plotSize: "50 × 60 ft (3,000 sq. ft.)",
    builtUpArea: "3,400 sq. ft. (Placeholder)",
    scope: "Structural Remodeling, Waterproofing & Interiors",
    year: "2025 (Placeholder)",
    summary:
      "Complete structural and interior transformation of a 22-year-old independent residence into a bright, modern sanctuary.",
    description: [
      "The original home suffered from compartmentalized rooms, roof seepage, and aging plumbing. After a structural audit, we introduced steel transfer beams to open the kitchen and living area.",
      "We replaced all concealed plumbing and wiring, waterproofed the terrace, and crafted a serene warm-minimalist interior.",
    ],
    highlights: [
      "Structural beam opening for an open-concept living core",
      "100% replacement of plumbing & FRLS electrical wiring",
      "Multi-coat terrace waterproofing with heat-reflective finish",
      "New Italian-finish vitrified flooring & custom joinery",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Koramangala Villa Transformation renovated living room",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        alt: "Renovated living area with warm wood accents",
        caption: "Opened-up living room flooded with garden daylight",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        alt: "Refined bedroom and wardrobe joinery",
        caption: "Custom floor-to-ceiling wardrobes and warm recessed lighting",
      },
    ],
  },
  {
    slug: "yelahanka-garden-residence",
    title: "Yelahanka Garden Residence",
    category: "Residential",
    location: "Yelahanka, Bangalore",
    areaSlug: "yelahanka",
    plotSize: "50 × 80 ft (4,000 sq. ft.)",
    builtUpArea: "4,600 sq. ft. (Placeholder)",
    scope: "Turnkey Residential Construction & Landscaping",
    year: "2024 (Placeholder)",
    summary:
      "An airy North Bangalore home wrapped in perimeter gardens, shaded sit-outs, and natural stone textures.",
    description: [
      "Set on a generous plot in Yelahanka, this home celebrates indoor-outdoor living with deep overhangs that shield interiors from summer glare while welcoming monsoon breezes.",
    ],
    highlights: [
      "Deep cantilevered verandahs and shaded sit-out decks",
      "Natural Sadarahalli granite & terracotta cladding",
      "Integrated rainwater percolation & grey-water garden reuse",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Yelahanka Garden Residence indoor-outdoor living space",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        alt: "Living area opening to garden",
        caption: "Seamless indoor-outdoor transition with sliding glass doors",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}
