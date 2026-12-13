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
    title: "Site Visit & Brief",
    copy: "We visit your plot or property in Bangalore, mark boundaries, and understand what you want to build.",
    serviceLabel: "Residential Construction",
    serviceHref: "/services/residential-construction",
  },
  {
    id: 2,
    code: "STAGE 02",
    title: "Plan & Scope Lock",
    copy: "We go through your drawings with you and list every material and specification in writing before work starts.",
    serviceLabel: "Explore Scope",
    serviceHref: "/services/residential-construction",
  },
  {
    id: 3,
    code: "STAGE 03",
    title: "Estimate & Schedule",
    copy: "You get an itemised estimate and a stage-by-stage schedule. Construction starts once your approved plans are in hand.",
    serviceLabel: "Explore Our Process",
    serviceHref: "/process",
  },
  {
    id: 4,
    code: "STAGE 04",
    title: "Civil & Behind-the-Wall Work",
    copy: "Foundation, structure, waterproofing, plumbing and electrical go in, with regular photo updates on WhatsApp.",
    serviceLabel: "Plumbing & Electrical",
    serviceHref: "/services/plumbing-services",
  },
  {
    id: 5,
    code: "STAGE 05",
    title: "Finishing & Snag Check",
    copy: "Flooring, painting, joinery and fixtures are completed and checked room by room.",
    serviceLabel: "Interior & Finishing",
    serviceHref: "/services/interior-finishing",
  },
  {
    id: 6,
    code: "STAGE 06",
    title: "Key Handover",
    copy: "We walk you through the finished home and hand over the keys. Plot in. Keys out.",
    serviceLabel: "Get a Project Estimate",
    serviceHref: "#handover-cta",
  },
];
