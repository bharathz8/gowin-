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
    title: "Site Visit & Brief",
    duration: "Stage 01",
    summary:
      "We visit your plot or property in Bangalore and understand what you want to build or renovate.",
    deliverables: [
      "On-site plot and road-access evaluation",
      "Discussion of your layout, usage, and property goals",
      "Clarification of scope and site readiness",
    ],
    clientInvolvement: "Share your plot details, drawings (if ready), and project goals.",
  },
  {
    step: "02",
    title: "Plan & Scope Lock",
    duration: "Stage 02",
    summary:
      "We go through your drawings with you and list every material and specification in writing before work starts.",
    deliverables: [
      "Detailed scope walkthrough against your drawings",
      "Written list of materials and agreed brands",
      "Clear room-by-room finishing specifications",
    ],
    clientInvolvement: "Review and approve the written material and specification list.",
  },
  {
    step: "03",
    title: "Estimate & Schedule",
    duration: "Stage 03",
    summary:
      "You get an itemised estimate and a stage-by-stage schedule. Construction starts once your approved plans are in hand.",
    deliverables: [
      "Itemised estimate with clear stage-wise payment milestones",
      "Stage-by-stage construction calendar",
      "Site mobilisation once owner-arranged plan approvals are in hand",
    ],
    clientInvolvement: "Arrange statutory plan approvals and sign off on the estimate and schedule.",
  },
  {
    step: "04",
    title: "Civil & Behind-the-Wall Work",
    duration: "Stage 04",
    summary:
      "Foundation, structure, waterproofing, plumbing and electrical go in, with regular photo updates on WhatsApp.",
    deliverables: [
      "Foundation, plinth, and RCC structural execution",
      "Masonry, plastering, waterproofing, concealed plumbing, and wiring",
      "Regular photo and progress updates shared on WhatsApp",
    ],
    clientInvolvement: "Review stage progress updates and complete stage-wise milestone payments.",
  },
  {
    step: "05",
    title: "Finishing & Snag Check",
    duration: "Stage 05",
    summary:
      "Flooring, painting, joinery and fixtures are completed and checked room by room.",
    deliverables: [
      "Flooring, tiling, doors, windows, and painting",
      "Plumbing fixture installation and electrical fitting",
      "Room-by-room snag check before final cleaning",
    ],
    clientInvolvement: "Walk through the rooms with us during the snag check.",
  },
  {
    step: "06",
    title: "Key Handover",
    duration: "Stage 06",
    summary:
      "We walk you through the finished home and hand over the keys.",
    deliverables: [
      "Final walkthrough of all completed spaces",
      "Handover of keys to your finished property",
    ],
    clientInvolvement: "Complete the final walkthrough and take possession of your keys.",
  },
];
