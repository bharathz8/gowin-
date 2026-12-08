"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, ScanLine } from "lucide-react";
import { houseStages } from "@/data/house-stages";
import { SheetLabel } from "@/components/drawing/SheetLabel";

export function ScrollBuildHouse() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(1);
  const [xray, setXray] = useState(false);
  const [progressPct, setProgressPct] = useState(16);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(Math.max(latest, 0), 1);
    const stage = Math.min(6, Math.max(1, Math.floor(clamped * 6) + 1));
    setActiveStage(stage);
    setProgressPct(Math.round(16 + clamped * 84));
  });

  const currentStage = houseStages[activeStage - 1] ?? houseStages[0];

  const layerVisible = (minStage: number) => activeStage >= minStage || xray;

  return (
    <section
      id="house-builder"
      ref={containerRef}
      className="relative bg-cream text-charcoal lg:min-h-[260vh]"
    >
      <div aria-hidden="true" className="bg-arch-grid bg-paper-grain pointer-events-none absolute inset-0" />

      {/* Pinned Viewport */}
      <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center">
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-12">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <SheetLabel sheet="A-02" title="THE HOUSE THAT BUILDS" revision="INTERACTIVE" />
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                From bare plot to warm lights.
              </h2>
            </div>

            {/* X-Ray Toggle */}
            <button
              type="button"
              aria-pressed={xray}
              onClick={() => setXray((v) => !v)}
              className={`inline-flex items-center gap-2.5 self-start rounded-lg border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all sm:self-auto ${
                xray
                  ? "border-blueprint bg-blueprint text-cream shadow-md"
                  : "border-charcoal/25 bg-white text-charcoal hover:border-accent-ink hover:text-accent-ink"
              }`}
            >
              <ScanLine className="h-4 w-4" aria-hidden="true" />
              {xray ? "Exit X-Ray View" : "See what’s behind the walls"}
            </button>
          </div>

          {/* Main Interactive Grid */}
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Measuring Scale Progress Bar (Desktop Left Edge) */}
            <div className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-center lg:gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-dark">
                0%
              </span>
              <div className="relative h-72 w-2 overflow-hidden rounded-full border border-charcoal/20 bg-white">
                <div
                  className="w-full bg-accent transition-all duration-300"
                  style={{ height: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent-ink">
                {progressPct}%
              </span>
            </div>

            {/* Inline-SVG Architectural House */}
            <div className="lg:col-span-6">
              <div
                className={`relative overflow-hidden rounded-2xl border p-4 transition-colors duration-500 sm:p-6 ${
                  xray
                    ? "border-blueprint bg-[#0C1829] text-cream"
                    : "border-charcoal/15 bg-white text-charcoal shadow-sm"
                }`}
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                  <span>{xray ? "X-RAY / MEP & STRUCTURAL" : currentStage.code}</span>
                  <span>{xray ? "CONCEALED SYSTEMS" : "ELEVATION VIEW"}</span>
                </div>

                <svg
                  viewBox="0 0 640 400"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Architectural line drawing of a Bangalore home being constructed in stages"
                >
                  <defs>
                    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#E8590C" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* LAYER 1: Plot Outline & Site Marking */}
                  <g
                    className="transition-opacity duration-500"
                    style={{ opacity: layerVisible(1) ? 1 : 0.15 }}
                  >
                    <line
                      x1="40"
                      y1="340"
                      x2="600"
                      y2="340"
                      stroke={xray ? "#60A5FA" : "#1E3A5F"}
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    {/* Corner Pegs */}
                    <circle cx="65" cy="340" r="4" fill="#E8590C" />
                    <circle cx="575" cy="340" r="4" fill="#E8590C" />
                    {/* Dimension Line */}
                    <line
                      x1="65"
                      y1="368"
                      x2="575"
                      y2="368"
                      stroke={xray ? "#93C5FD" : "#525866"}
                      strokeWidth="1"
                    />
                    <line x1="65" y1="362" x2="65" y2="374" stroke="#E8590C" strokeWidth="1.5" />
                    <line x1="575" y1="362" x2="575" y2="374" stroke="#E8590C" strokeWidth="1.5" />
                    <text
                      x="320"
                      y="384"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="monospace"
                      fill={xray ? "#93C5FD" : "#525866"}
                    >
                      PLOT BOUNDARY &amp; SETBACK LINE
                    </text>
                  </g>

                  {/* LAYER 2: Foundation & Columns */}
                  <g
                    className="transition-opacity duration-500"
                    style={{ opacity: layerVisible(2) ? 1 : 0 }}
                  >
                    {/* Footing pads */}
                    <rect x="112" y="330" width="36" height="14" fill={xray ? "#1E3A5F" : "#D6CFC4"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    <rect x="282" y="330" width="36" height="14" fill={xray ? "#1E3A5F" : "#D6CFC4"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    <rect x="492" y="330" width="36" height="14" fill={xray ? "#1E3A5F" : "#D6CFC4"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    {/* Plinth Beam */}
                    <rect x="115" y="316" width="410" height="14" fill={xray ? "#1E3A5F" : "#E5DFD5"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    {/* Columns */}
                    <rect x="124" y="136" width="12" height="180" fill={xray ? "#1E3A5F" : "#E5DFD5"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    <rect x="294" y="136" width="12" height="180" fill={xray ? "#1E3A5F" : "#E5DFD5"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                    <rect x="504" y="136" width="12" height="180" fill={xray ? "#1E3A5F" : "#E5DFD5"} stroke={xray ? "#60A5FA" : "#0F1115"} strokeWidth="1.5" />
                  </g>

                  {/* LAYER 3: Slabs & Walls Rising */}
                  <g
                    className="transition-opacity duration-500"
                    style={{
                      opacity: layerVisible(3) ? (xray ? 0.25 : 1) : 0,
                    }}
                  >
                    {/* Main House Volume */}
                    <rect
                      x="130"
                      y="138"
                      width="380"
                      height="178"
                      fill="#F7F4EF"
                      stroke="#0F1115"
                      strokeWidth="2"
                    />
                    {/* Cantilevered Architectural Roof Overhang */}
                    <polygon
                      points="96,138 320,82 548,138 525,148 320,98 115,148"
                      fill="#0F1115"
                    />
                    {/* Porch Canopy */}
                    <rect x="92" y="196" width="40" height="8" fill="#0F1115" />
                  </g>

                  {/* LAYER 4 & X-RAY: Plumbing, Electrical & Structural Steel */}
                  <g
                    className="transition-opacity duration-500"
                    style={{ opacity: layerVisible(4) ? 1 : 0 }}
                  >
                    {/* Rebar / Structural Steel (highlighted in X-Ray) */}
                    <g style={{ opacity: xray ? 1 : 0.3 }}>
                      <line x1="130" y1="140" x2="130" y2="336" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="300" y1="140" x2="300" y2="336" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="510" y1="140" x2="510" y2="336" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="124" y1="144" x2="516" y2="144" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" />
                    </g>

                    {/* Concealed Plumbing Lines (Blueprint Blue) */}
                    <path
                      d="M 465 340 L 465 210 L 385 210 L 385 265"
                      fill="none"
                      stroke={xray ? "#38BDF8" : "#1E3A5F"}
                      strokeWidth={xray ? "3" : "2"}
                    />
                    <circle cx="465" cy="210" r="3.5" fill="#38BDF8" />

                    {/* Electrical Conduits & Earthing (Burnt Orange) */}
                    <path
                      d="M 165 340 L 165 170 L 340 170 L 340 230"
                      fill="none"
                      stroke="#E8590C"
                      strokeWidth={xray ? "2.5" : "1.75"}
                    />
                    {/* Earthing Pit */}
                    <line x1="155" y1="352" x2="175" y2="352" stroke="#E8590C" strokeWidth="2" />
                    <line x1="160" y1="358" x2="170" y2="358" stroke="#E8590C" strokeWidth="2" />
                  </g>

                  {/* LAYER 5: Finishing, Windows & Doors */}
                  <g
                    className="transition-opacity duration-500"
                    style={{
                      opacity: layerVisible(5) ? (xray ? 0.3 : 1) : 0,
                    }}
                  >
                    {/* Main Timber Front Door */}
                    <rect
                      x="175"
                      y="214"
                      width="56"
                      height="102"
                      fill="#1E3A5F"
                      stroke="#0F1115"
                      strokeWidth="2"
                    />
                    <circle cx="222" cy="268" r="3" fill="#E8590C" />

                    {/* Wide Architectural Glazing */}
                    <rect
                      x="265"
                      y="185"
                      width="115"
                      height="82"
                      fill="#DCE7F3"
                      stroke="#0F1115"
                      strokeWidth="2"
                    />
                    <line x1="322" y1="185" x2="322" y2="267" stroke="#0F1115" strokeWidth="1.5" />

                    {/* Side Louver Window */}
                    <rect
                      x="412"
                      y="185"
                      width="68"
                      height="82"
                      fill="#DCE7F3"
                      stroke="#0F1115"
                      strokeWidth="2"
                    />
                    <line x1="412" y1="212" x2="480" y2="212" stroke="#0F1115" strokeWidth="1" />
                    <line x1="412" y1="239" x2="480" y2="239" stroke="#0F1115" strokeWidth="1" />
                  </g>

                  {/* LAYER 6: Lights On & Swinging Handover Key Tag */}
                  <g
                    className="transition-opacity duration-500"
                    style={{ opacity: activeStage >= 6 && !xray ? 1 : 0 }}
                  >
                    <rect x="267" y="187" width="111" height="78" fill="url(#warmGlow)" />
                    <rect x="414" y="187" width="64" height="78" fill="url(#warmGlow)" />
                    {/* Swinging Handover Key Tag */}
                    <g transform="translate(532, 146)">
                      <line x1="0" y1="0" x2="0" y2="26" stroke="#E8590C" strokeWidth="1.5" />
                      <rect x="-34" y="26" width="68" height="22" rx="4" fill="#E8590C" />
                      <text
                        x="0"
                        y="40"
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="monospace"
                        fill="#FFFFFF"
                      >
                        HANDOVER
                      </text>
                    </g>
                  </g>

                  {/* X-RAY CALLOUT LABELS */}
                  {xray && (
                    <g fontFamily="monospace" fontSize="10" fontWeight="600">
                      <rect x="176" y="150" width="134" height="20" rx="3" fill="#0F1115" stroke="#E8590C" />
                      <text x="243" y="164" textAnchor="middle" fill="#FF7A33">
                        EARTHING &amp; CONDUITS
                      </text>

                      <rect x="360" y="184" width="136" height="20" rx="3" fill="#0F1115" stroke="#38BDF8" />
                      <text x="428" y="198" textAnchor="middle" fill="#38BDF8">
                        CONCEALED PLUMBING
                      </text>

                      <rect x="52" y="220" width="124" height="20" rx="3" fill="#0F1115" stroke="#F97316" />
                      <text x="114" y="234" textAnchor="middle" fill="#FDBA74">
                        STRUCTURAL STEEL
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </div>

            {/* Crawlable HTML Stage Panel */}
            <div className="lg:col-span-5">
              {/* Active Stage Spotlight Card */}
              <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-sm">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                  {currentStage.code} / 06
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                  {currentStage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-dark sm:text-base">
                  {currentStage.copy}
                </p>
                <Link
                  href={currentStage.serviceHref}
                  data-cursor="key"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
                >
                  {currentStage.serviceLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Crawlable Interactive Stage Index (also works on click/tap for mobile & keyboard) */}
              <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {houseStages.map((stage) => {
                  const isActive = stage.id === activeStage;
                  return (
                    <li key={stage.id}>
                      <button
                        type="button"
                        onClick={() => setActiveStage(stage.id)}
                        className={`w-full rounded-lg border px-3 py-2.5 text-left transition-all ${
                          isActive
                            ? "border-charcoal bg-charcoal text-cream"
                            : "border-charcoal/15 bg-white/80 text-charcoal hover:border-accent-ink"
                        }`}
                      >
                        <span
                          className={`block font-mono text-[10px] uppercase tracking-wider ${
                            isActive ? "text-accent-bright" : "text-muted-dark"
                          }`}
                        >
                          0{stage.id}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold">
                          {stage.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
