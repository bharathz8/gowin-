export type FinishLevel = "Standard" | "Premium" | "Luxury";

export interface EstimatorRateConfig {
  label: FinishLevel;
  tagline: string;
  // PLACEHOLDER RATES (INR per sq. ft. of built-up area) — Replace with your verified rates
  minRatePerSqFt: number;
  maxRatePerSqFt: number;
  highlights: string[];
}

export const estimatorFinishRates: Record<FinishLevel, EstimatorRateConfig> = {
  Standard: {
    label: "Standard",
    tagline: "Essential IS-grade structure with durable everyday finishes.",
    minRatePerSqFt: 1850,
    maxRatePerSqFt: 2050,
    highlights: [
      "RCC framed structure with branded steel & cement",
      "Standard vitrified flooring & ceramic bathroom tiles",
      "Concealed CPVC plumbing & FRLS copper wiring",
    ],
  },
  Premium: {
    label: "Premium",
    tagline: "Elevated architectural detailing, branded sanitaryware & stone accents.",
    minRatePerSqFt: 2200,
    maxRatePerSqFt: 2500,
    highlights: [
      "Large-format vitrified/granite flooring",
      "Teak main door & uPVC/system aluminum windows",
      "Enhanced waterproofing & branded modular switches",
    ],
  },
  Luxury: {
    label: "Luxury",
    tagline: "Bespoke materials, Italian marble, and signature facade treatments.",
    minRatePerSqFt: 2700,
    maxRatePerSqFt: 3200,
    highlights: [
      "Italian marble / engineered wood flooring options",
      "Custom architectural facade louvers & smart-ready wiring",
      "High-end concealed diverters & acoustic glazing",
    ],
  },
};

// PLACEHOLDER OPTIONAL EXTRAS (INR flat/per-sq-ft estimates) — Replace with your verified rates
export const estimatorExtras = [
  {
    id: "interiors",
    label: "Turnkey Interiors Package",
    description: "Modular kitchen, wardrobes, and false ceiling joinery",
    minPerBuiltUpSqFt: 380,
    maxPerBuiltUpSqFt: 550,
    flatMin: 0,
    flatMax: 0,
  },
  {
    id: "mep-upgrade",
    label: "Plumbing & Electrical Upgrade",
    description: "Hydro-pneumatic booster, EV conduit & surge protection",
    minPerBuiltUpSqFt: 0,
    maxPerBuiltUpSqFt: 0,
    flatMin: 180000,
    flatMax: 260000,
  },
  {
    id: "compound-wall",
    label: "Compound Wall & Architectural Gate",
    description: "Perimeter masonry wall, MS/timber gate & exterior lighting",
    minPerBuiltUpSqFt: 0,
    maxPerBuiltUpSqFt: 0,
    flatMin: 220000,
    flatMax: 340000,
  },
] as const;

export type ExtraId = (typeof estimatorExtras)[number]["id"];
