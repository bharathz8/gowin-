export interface AreaFaq {
  question: string;
  answer: string;
}

export interface AreaItem {
  slug: string;
  name: string;
  zone: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  typicalPlots: string[];
  localConsiderations: Array<{
    title: string;
    detail: string;
  }>;
  recommendedServiceSlugs: string[];
  featuredProjectSlug: string;
  faqs: AreaFaq[];
}

export const areasData: AreaItem[] = [
  {
    slug: "whitefield",
    name: "Whitefield",
    zone: "East Bangalore",
    metaTitle: "Turnkey Home Construction in Whitefield, Bangalore",
    metaDescription:
      "House construction company in Whitefield, Bangalore. Custom villas, commercial studios, and turnkey residential builds engineered for East Bangalore plots.",
    headline: "Turnkey Home & Studio Construction in Whitefield",
    intro:
      "Whitefield has evolved from a quiet Anglo-Indian settlement into East Bangalore’s premier residential and technology hub—spanning ITPL, Brookefield, Kadugodi, and Varthur. Building here means balancing contemporary architectural aesthetics with East Bangalore’s specific water quality, traffic logistics, and gated-community design norms.",
    typicalPlots: [
      "Gated villa plots (2,400 to 4,000+ sq. ft.) along ECC Road and Borewell Road",
      "30×40 and 40×60 independent residential sites in Kadugodi and Hope Farm",
      "Commercial and mixed-use frontage plots near ITPL Main Road",
    ],
    localConsiderations: [
      {
        title: "Hard Borewell Water & Plumbing Longevity",
        detail:
          "Whitefield groundwater often carries high TDS. We specify corrosion-resistant CPVC/PPR piping, dedicated water-softener bypass loops, and easily accessible maintenance shafts.",
      },
      {
        title: "Material Logistics & Peak-Hour Planning",
        detail:
          "With heavy commuter traffic around Whitefield Main Road and Hoodi, our site teams schedule RMC concrete pours and steel deliveries during off-peak windows to prevent delays.",
      },
      {
        title: "Gated Community Architectural Guidelines",
        detail:
          "Many Whitefield enclaves enforce uniform setback, compound wall, and facade color norms. We coordinate directly with association review boards before construction.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "commercial-construction",
      "plumbing-services",
    ],
    featuredProjectSlug: "whitefield-studio-office",
    faqs: [
      {
        question: "Do you build inside gated villa layouts in Whitefield?",
        answer:
          "Yes. We handle both independent BBMP/BDA plots and gated-community plots in Whitefield, adhering to association working-hour rules, material pass protocols, and facade guidelines.",
      },
      {
        question: "How do you protect plumbing fixtures from Whitefield’s hard water?",
        answer:
          "We design dedicated inlet provisions for whole-house water softeners and RO lines, paired with pressure-tested CPVC piping and accessible concealed valves.",
      },
    ],
  },
  {
    slug: "sarjapur-road",
    name: "Sarjapur Road",
    zone: "South-East Bangalore",
    metaTitle: "House Construction Company in Sarjapur Road, Bangalore",
    metaDescription:
      "Turnkey home construction on Sarjapur Road, Bangalore. Soil-tested foundations, custom villa builds, and transparent BOQ contracting from Bellandur to Dommasandra.",
    headline: "Engineered Turnkey Homes Along Sarjapur Road",
    intro:
      "Stretching from Bellandur and Kaikondrahalli through Carmelaram to Dommasandra, Sarjapur Road is one of Bangalore’s fastest-growing family residential corridors. Because the belt sits near interconnected lake chains, rigorous soil investigation and foundation engineering are essential before a single brick is laid.",
    typicalPlots: [
      "40×60 and 50×80 villa plots inside modern residential townships",
      "30×40 residential sites in Kasavanahalli, Haralur, and Hadosiddapura",
      "Large-format custom home plots toward Dommasandra and Sompura",
    ],
    localConsiderations: [
      {
        title: "Lake-Belt Soil & Foundation Testing",
        detail:
          "Pockets near Bellandur, Kaikondrahalli, and Saul Kere can exhibit expansive clay or variable soil bearing capacity. We mandate geotechnical soil testing to size footings accurately.",
      },
      {
        title: "Monsoon Drainage & Sump Waterproofing",
        detail:
          "Heavy seasonal runoff along Sarjapur’s undulating terrain demands elevated plinths, crystalline waterproofing in underground sumps, and well-graded storm drains.",
      },
      {
        title: "Work-From-Home Acoustic & Power Readiness",
        detail:
          "With many tech families working hybrid schedules, we integrate quiet study zones, CAT-6 structured cabling conduits, and seamless inverter/UPS changeover circuits.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "renovation-remodeling",
      "electrical-services",
    ],
    featuredProjectSlug: "koramangala-villa-transformation",
    faqs: [
      {
        question: "Why is soil testing especially important on Sarjapur Road?",
        answer:
          "Soil strata vary significantly across Sarjapur Road—especially near former tank beds and lakes. A geotechnical report ensures your structural engineer designs the right footing depth and reinforcement.",
      },
      {
        question: "Can you coordinate approvals for plots outside core BBMP limits?",
        answer:
          "Yes, we assist with documentation and sanction drawings aligned with the applicable local planning authority or panchayat jurisdiction along Sarjapur Road.",
      },
    ],
  },
  {
    slug: "hsr-layout",
    name: "HSR Layout",
    zone: "South-East Bangalore",
    metaTitle: "Building Contractors in HSR Layout, Bangalore",
    metaDescription:
      "Turnkey residential and commercial construction in HSR Layout, Bangalore. Built for BDA Sectors 1 to 7 with clean site management and modern architecture.",
    headline: "Residential & Boutique Commercial Builds in HSR Layout",
    intro:
      "With its numbered BDA Sectors 1 through 7, tree-lined avenues, and thriving startup ecosystem along 27th Main and Outer Ring Road, HSR Layout commands some of Bangalore’s highest land values. Maximizing natural light and functional space on standardized BDA plots requires thoughtful architectural geometry.",
    typicalPlots: [
      "Standard BDA 30×40, 40×60, and 50×80 residential sites across Sectors 1–7",
      "Corner plots suited for boutique commercial studios and clinics",
      "Aging 1990s homes undergoing structural renovation or complete rebuilds",
    ],
    localConsiderations: [
      {
        title: "Daylight & Ventilation on Tight Urban Lots",
        detail:
          "In densely built HSR sectors, side setbacks are close to neighboring walls. We design internal lightwells, skylights, and cross-ventilation shafts so rooms stay bright.",
      },
      {
        title: "Clean Site Housekeeping in Mature Sectors",
        detail:
          "HSR streets are active residential neighborhoods. We enforce safety netting, covered material staging, and strict debris-clearance schedules to keep neighbors comfortable.",
      },
      {
        title: "Boutique Commercial & Studio Compliance",
        detail:
          "For commercial frontage plots on 27th Main or 19th Main, we plan column-free layouts, acoustic glazing, and three-phase power distribution.",
      },
    ],
    recommendedServiceSlugs: [
      "commercial-construction",
      "residential-construction",
      "interior-finishing",
    ],
    featuredProjectSlug: "hsr-boutique-commercial-hub",
    faqs: [
      {
        question: "Do you undertake both residential homes and commercial offices in HSR Layout?",
        answer:
          "Yes. We build custom family residences in quieter HSR sectors as well as boutique retail and office buildings along commercial corridors.",
      },
      {
        question: "How do you manage dust and debris in busy HSR streets?",
        answer:
          "We use green shade-net scaffolding wraps, designated on-site material zones, and scheduled covered-tipper debris removal.",
      },
    ],
  },
  {
    slug: "yelahanka",
    name: "Yelahanka",
    zone: "North Bangalore",
    metaTitle: "Turnkey Home Construction in Yelahanka, Bangalore",
    metaDescription:
      "Custom home construction in Yelahanka and North Bangalore. Spacious architectural homes, passive cooling design, and turnkey execution by Gowin Buildworks.",
    headline: "Architectural Turnkey Residences in Yelahanka",
    intro:
      "Anchored by Yelahanka New Town, Sahakarnagar, and the Airport Road growth corridor, North Bangalore offers wider roads, greener avenues, and generous plot dimensions. Homes here can embrace verandahs, perimeter gardens, and indoor-outdoor living without feeling hemmed in.",
    typicalPlots: [
      "40×60 and 50×80 BDA/KHB plots in Yelahanka New Town and Sahakarnagar",
      "Plotted villa developments along Doddaballapur Road and Kogilu",
      "Larger corner and dual-frontage residential sites",
    ],
    localConsiderations: [
      {
        title: "Passive Solar Shading & Heat Reduction",
        detail:
          "North Bangalore’s open skies bring strong afternoon sun. We orient living spaces toward north/east light and use deep overhangs, louvers, and insulated roof treatments.",
      },
      {
        title: "Rainwater Harvesting & Percolation",
        detail:
          "Yelahanka’s red loamy soil is ideal for groundwater recharge. We pair roof filtration with deep recharge pits and garden grey-water reuse loops.",
      },
      {
        title: "Dedicated North Bangalore Supervision",
        detail:
          "Our site engineers and vetted material suppliers across Hebbal–Yelahanka ensure consistent concrete quality and zero transit bottlenecks.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "interior-finishing",
      "plumbing-services",
    ],
    featuredProjectSlug: "yelahanka-garden-residence",
    faqs: [
      {
        question: "Do you serve Sahakarnagar, Jakkur, and Kogilu near Yelahanka?",
        answer:
          "Yes, our North Bangalore execution team covers Yelahanka New Town, Sahakarnagar, Jakkur, Vidyaranyapura, and Kogilu.",
      },
      {
        question: "What roof insulation options do you recommend for Yelahanka summers?",
        answer:
          "We recommend cool-roof heat-reflective tiles or extruded polystyrene (XPS) terrace insulation beneath weather-proof screed to lower indoor temperatures.",
      },
    ],
  },
  {
    slug: "electronic-city",
    name: "Electronic City",
    zone: "South Bangalore",
    metaTitle: "Home Construction Company in Electronic City, Bangalore",
    metaDescription:
      "Turnkey residential and rental-ready home construction in Electronic City Phase 1 & 2, Bangalore. Transparent pricing and engineered quality.",
    headline: "Turnkey Homes & Commercial Spaces in Electronic City",
    intro:
      "Across Electronic City Phase 1, Phase 2, Neeladri Road, and Bettadasanapura, homeowners build both self-occupied family residences and high-utility rental properties. Smart structural planning and durable, low-maintenance finishes make all the difference for long-term returns.",
    typicalPlots: [
      "30×40 and 30×50 residential plots around Neeladri Road and Doddatogur",
      "40×60 family home plots in gated layouts near Phase 2",
      "Mixed-use commercial and studio plots along Hosur Road feeders",
    ],
    localConsiderations: [
      {
        title: "Water Storage & Hydro-Pneumatic Sizing",
        detail:
          "Many pockets rely on a combination of borewell and tanker supply. We size underground sumps and dual-source filtration cleanly so households never face shortages.",
      },
      {
        title: "Durable, Low-Maintenance Material Specs",
        detail:
          "For properties with high daily occupancy, we recommend heavy-duty vitrified tiles, anti-skid wet-area flooring, and branded CPVC/FRLS MEP fittings.",
      },
      {
        title: "BESCOM & EV Charging Readiness",
        detail:
          "We plan dedicated meter boards, earthing pits, and parking EV-charger conduits from the structural stage.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "electrical-services",
      "plumbing-services",
    ],
    featuredProjectSlug: "jp-nagar-contemporary-home",
    faqs: [
      {
        question: "Can you design a home in Electronic City with separate utility meters?",
        answer:
          "Yes. If you plan independent living units within your building, we design segregated electrical circuits, sub-meters, and independent plumbing shut-off valves.",
      },
      {
        question: "Do you handle construction in both Phase 1 and Phase 2?",
        answer:
          "Yes, we work across Electronic City Phase 1, Phase 2, Neeladri Nagar, and neighboring Bommasandra/Hosa Road layouts.",
      },
    ],
  },
  {
    slug: "jp-nagar",
    name: "JP Nagar",
    zone: "South Bangalore",
    metaTitle: "Residential Construction & Renovation in JP Nagar, Bangalore",
    metaDescription:
      "Trusted residential construction and home renovation in JP Nagar Phases 1–8, Bangalore. Custom 30×40 & 40×60 homes by Gowin Buildworks.",
    headline: "Custom Homes & Structural Renovations in JP Nagar",
    intro:
      "Spanning established Phases 1 to 6 and newer Phases 7 and 8 toward Bannerghatta Road and Puttenahalli, JP Nagar blends old-Bangalore canopy charm with vibrant urban convenience. Whether you are rebuilding an ancestral plot or modernizing an existing residence, execution in mature lanes demands precision.",
    typicalPlots: [
      "Classic 30×40 and 40×60 BDA plots in Phases 1 through 6",
      "Newer residential sites in JP Nagar 7th and 8th Phase",
      "20-to-30-year-old independent houses ready for structural remodeling",
    ],
    localConsiderations: [
      {
        title: "Compact-Lane Concrete & Material Access",
        detail:
          "Older JP Nagar phases feature mature avenue trees and narrower internal cross-roads. We plan mini-transit mixers and careful material staging without obstructing neighbors.",
      },
      {
        title: "Safe Demolition & Adjoining-Wall Protection",
        detail:
          "When rebuilding on tight plots, we inspect adjoining compound walls and execute controlled dismantling with proper shoring where needed.",
      },
      {
        title: "Renovation vs. Rebuild Feasibility Audits",
        detail:
          "Not every older home needs demolition. Our engineers assess your existing RCC frame and foundation to give you an honest renovation-versus-rebuild cost comparison.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "renovation-remodeling",
      "interior-finishing",
    ],
    featuredProjectSlug: "jp-nagar-contemporary-home",
    faqs: [
      {
        question: "Can you evaluate whether our old JP Nagar house should be renovated or rebuilt?",
        answer:
          "Yes. Our structural engineer conducts an on-site condition assessment of columns, beams, dampness, and MEP lines to help you decide objectively.",
      },
      {
        question: "Do you work in JP Nagar 7th and 8th Phase as well?",
        answer:
          "Yes, we serve all phases of JP Nagar as well as adjoining Jayanagar, BTM Layout, and Bannerghatta Road neighborhoods.",
      },
    ],
  },
  {
    slug: "hebbal",
    name: "Hebbal",
    zone: "North Bangalore",
    metaTitle: "Building Contractors in Hebbal, Bangalore | Gowin Buildworks",
    metaDescription:
      "Turnkey residential and commercial construction in Hebbal, Bangalore. Lake-zone waterproofing, acoustic glazing, and engineered builds.",
    headline: "Precision Construction for Hebbal & Outer Ring Road",
    intro:
      "Positioned at the intersection of Bellary Road and the Outer Ring Road, Hebbal—including Kempapura, Dasarahalli, and Sanjaynagar—connects central Bangalore to the airport. Properties here benefit from superior connectivity, while proximity to Hebbal Lake and arterial highways calls for specialized waterproofing and acoustic detailing.",
    typicalPlots: [
      "30×40 and 40×60 residential plots in Kempapura and Sanjaynagar",
      "Commercial and mixed-use plots near Hebbal Ring Road",
      "Custom villa plots around Nagavara and Manyata periphery",
    ],
    localConsiderations: [
      {
        title: "High Water-Table Waterproofing",
        detail:
          "Zones near Hebbal Lake and Nagavara can experience higher seasonal groundwater levels. We apply multi-layer damp-proof courses, crystalline admixtures, and sump waterproofing.",
      },
      {
        title: "Acoustic Insulation Near Arterial Roads",
        detail:
          "For plots near Bellary Road or ORR, we specify uPVC/aluminum double-glazed windows and solid-core acoustic doors to keep interiors serene.",
      },
      {
        title: "Commercial-Grade Structural & MEP Specs",
        detail:
          "For office or clinic builds near Manyata Tech Park, we engineer clean service shafts, backup power integration, and modern glass-and-stone facades.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "commercial-construction",
      "electrical-services",
    ],
    featuredProjectSlug: "yelahanka-garden-residence",
    faqs: [
      {
        question: "How do you prevent rising dampness in Hebbal plots near lake zones?",
        answer:
          "We combine proper plinth elevation, anti-capillary damp-proof courses at plinth level, and crystalline waterproofing in underground water sumps.",
      },
      {
        question: "Do you take up commercial office or clinic builds near Hebbal ORR?",
        answer:
          "Yes, we execute turnkey commercial buildings and studio offices across Hebbal, Nagavara, and Sanjaynagar.",
      },
    ],
  },
  {
    slug: "kanakapura-road",
    name: "Kanakapura Road",
    zone: "South-West Bangalore",
    metaTitle: "Turnkey Home Construction on Kanakapura Road, Bangalore",
    metaDescription:
      "Custom home construction on Kanakapura Road, Bangalore. Contour-adapted foundations, eco-conscious architecture, and turnkey delivery.",
    headline: "Contour-Adapted, Serene Homes on Kanakapura Road",
    intro:
      "From Banashankari 6th Stage and Thalaghattapura to Vajarahalli and Kaggalipura, Kanakapura Road combines Metro Green Line convenience with rocky outcrops, gentle slopes, and lush greenery. Building here rewards architecture that works with natural terrain rather than fighting it.",
    typicalPlots: [
      "BDA Banashankari 6th Stage 30×40, 40×60, and 50×80 plots",
      "Sloped and corner villa plots in Thalaghattapura and Turahalli belt",
      "Eco-conscious weekend and primary residences toward Kaggalipura",
    ],
    localConsiderations: [
      {
        title: "Sloped Terrain & Retaining Wall Engineering",
        detail:
          "Undulating plots along Kanakapura Road often require stepped foundations, RCC retaining walls, and smart site grading to turn level differences into split-level gardens.",
      },
      {
        title: "Rock-Strata Excavation Planning",
        detail:
          "Hard granite strata are common in South-West Bangalore. We plan controlled rock excavation and reuse excavated stone in compound walls and sub-base.",
      },
      {
        title: "Natural Cooling & Eco-Materials",
        detail:
          "Surrounded by green belts, Kanakapura Road homes shine with terracotta jaalis, natural Sadarahalli stone, cross-ventilated courtyards, and solar water heating.",
      },
    ],
    recommendedServiceSlugs: [
      "residential-construction",
      "interior-finishing",
      "plumbing-services",
    ],
    featuredProjectSlug: "indiranagar-courtyard-residence",
    faqs: [
      {
        question: "Do you build on sloped or rocky plots in Banashankari 6th Stage and Thalaghattapura?",
        answer:
          "Yes. Our structural engineers design stepped footings and retaining walls tailored to your plot’s exact contour survey and rock profile.",
      },
      {
        question: "Can you incorporate sustainable features like rainwater recharge and solar?",
        answer:
          "Absolutely. Every Kanakapura Road home we build includes rainwater harvesting provisions, solar hot-water piping, and passive ventilation.",
      },
    ],
  },
];

export function getAreaBySlug(slug: string): AreaItem | undefined {
  return areasData.find((a) => a.slug === slug);
}
