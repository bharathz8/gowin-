export interface HouseStage {
  id: number;
  code: string;
  title: string;
  copy: string;
  serviceLabel: string;
  serviceHref: string;
}

export const houseStages: HouseStage[] = [
  {
    id: 1,
    code: "STAGE 01",
    title: "Plot Outline & Site Marking",
    copy: "We survey your Bangalore plot, mark setbacks with lime-line precision, and verify soil bearing before digging a single trench.",
    serviceLabel: "Residential Construction",
    serviceHref: "/services/residential-construction",
  },
  {
    id: 2,
    code: "STAGE 02",
    title: "Foundation & Columns",
    copy: "Footing pads, plinth beams, and vertical RCC columns go in—checked for alignment, cover blocks, and curing discipline.",
    serviceLabel: "Structural & Civil Scope",
    serviceHref: "/services/residential-construction",
  },
  {
    id: 3,
    code: "STAGE 03",
    title: "Slabs & Walls Rising",
    copy: "Masonry walls, overhangs, and the roof slab take shape—engineered for cross-ventilation and Bangalore’s seasonal rains.",
    serviceLabel: "Explore Our Process",
    serviceHref: "/process",
  },
  {
    id: 4,
    code: "STAGE 04",
    title: "Plumbing & Electrical Routing",
    copy: "We handle concealed plumbing lines, drainage routing, and electrical wiring and upgrades for residential and commercial builds.",
    serviceLabel: "Plumbing & Electrical",
    serviceHref: "/services/plumbing-services",
  },
  {
    id: 5,
    code: "STAGE 05",
    title: "Finishing, Windows & Doors",
    copy: "Interior and exterior painting, doors, windows, and finishing works bring warmth, durability, and polish to your home.",
    serviceLabel: "Interior & Finishing",
    serviceHref: "/services/interior-finishing",
  },
  {
    id: 6,
    code: "STAGE 06",
    title: "Complete & Handover",
    copy: "We finish the planned work, review the completed project with you, and hand over your ready space.",
    serviceLabel: "Get a Project Estimate",
    serviceHref: "#handover-cta",
  },
];
