"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import {
  estimatorFinishRates,
  estimatorExtras,
  type FinishLevel,
  type ExtraId,
} from "@/lib/estimator-config";
import { DimensionLine } from "@/components/drawing/DimensionLine";

function formatLakhs(amountInInr: number): string {
  const lakhs = amountInInr / 100000;
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(1)} Lakhs`;
}

export function CostEstimatorClient() {
  const [plotSize, setPlotSize] = useState(1200);
  const [builtUpArea, setBuiltUpArea] = useState(2200);
  const [finish, setFinish] = useState<FinishLevel>("Premium");
  const [selectedExtras, setSelectedExtras] = useState<ExtraId[]>([]);

  const toggleExtra = (id: ExtraId) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { minTotal, maxTotal, rangeLabel } = useMemo(() => {
    const rate = estimatorFinishRates[finish];
    let min = builtUpArea * rate.minRatePerSqFt;
    let max = builtUpArea * rate.maxRatePerSqFt;

    for (const extra of estimatorExtras) {
      if (selectedExtras.includes(extra.id)) {
        min += builtUpArea * extra.minPerBuiltUpSqFt + extra.flatMin;
        max += builtUpArea * extra.maxPerBuiltUpSqFt + extra.flatMax;
      }
    }

    const label = `${formatLakhs(min)} – ${formatLakhs(max)}`;
    return { minTotal: min, maxTotal: max, rangeLabel: label };
  }, [builtUpArea, finish, selectedExtras]);

  const quoteHref = `/contact?estimate=${encodeURIComponent(
    `${rangeLabel} (${plotSize} sq ft plot, ${builtUpArea} sq ft built-up, ${finish} finish)`
  )}`;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-8 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
        {/* Plot Size */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="plot-size-input"
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-charcoal"
            >
              01 / Plot Size (sq. ft.)
            </label>
            <span className="font-mono text-sm font-semibold text-accent-ink">
              {plotSize.toLocaleString("en-IN")} sq. ft.
            </span>
          </div>
          <input
            id="plot-size-input"
            type="range"
            min={600}
            max={6000}
            step={100}
            value={plotSize}
            onChange={(e) => setPlotSize(Number(e.target.value))}
            className="mt-3 w-full accent-[#E8590C]"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { label: "30×40 (1,200)", val: 1200 },
              { label: "30×50 (1,500)", val: 1500 },
              { label: "40×60 (2,400)", val: 2400 },
              { label: "50×80 (4,000)", val: 4000 },
            ].map((preset) => (
              <button
                key={preset.val}
                type="button"
                onClick={() => setPlotSize(preset.val)}
                className={`rounded-md border px-3 py-1 font-mono text-[11px] transition-colors ${
                  plotSize === preset.val
                    ? "border-charcoal bg-charcoal text-cream"
                    : "border-charcoal/15 bg-cream text-charcoal hover:border-accent-ink"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Built-Up Area */}
        <div className="border-t border-charcoal/10 pt-6">
          <div className="flex items-center justify-between">
            <label
              htmlFor="builtup-input"
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-charcoal"
            >
              02 / Target Built-Up Area (sq. ft.)
            </label>
            <span className="font-mono text-sm font-semibold text-accent-ink">
              {builtUpArea.toLocaleString("en-IN")} sq. ft.
            </span>
          </div>
          <input
            id="builtup-input"
            type="range"
            min={800}
            max={10000}
            step={100}
            value={builtUpArea}
            onChange={(e) => setBuiltUpArea(Number(e.target.value))}
            className="mt-3 w-full accent-[#E8590C]"
          />
        </div>

        {/* Finish Level */}
        <div className="border-t border-charcoal/10 pt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
            03 / Specification &amp; Finish Tier
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {(Object.keys(estimatorFinishRates) as FinishLevel[]).map((tier) => {
              const cfg = estimatorFinishRates[tier];
              const active = finish === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFinish(tier)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    active
                      ? "border-charcoal bg-charcoal text-cream shadow-md"
                      : "border-charcoal/15 bg-cream/60 text-charcoal hover:border-accent-ink"
                  }`}
                >
                  <p className="font-serif text-lg font-semibold">{cfg.label}</p>
                  <p
                    className={`mt-1 font-mono text-[11px] ${
                      active ? "text-accent-bright" : "text-accent-ink"
                    }`}
                  >
                    ₹{cfg.minRatePerSqFt}–₹{cfg.maxRatePerSqFt}/sq.ft.*
                  </p>
                  <p
                    className={`mt-2 text-xs ${
                      active ? "text-cream/75" : "text-muted-dark"
                    }`}
                  >
                    {cfg.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Extras */}
        <div className="border-t border-charcoal/10 pt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
            04 / Optional Add-On Packages
          </p>
          <div className="mt-3 space-y-2.5">
            {estimatorExtras.map((extra) => {
              const checked = selectedExtras.includes(extra.id);
              return (
                <label
                  key={extra.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    checked
                      ? "border-accent-ink bg-accent/5"
                      : "border-charcoal/15 bg-white hover:border-charcoal/35"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleExtra(extra.id)}
                    className="mt-1 h-4 w-4 accent-[#E8590C]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      {extra.label}
                    </p>
                    <p className="text-xs text-muted-dark">{extra.description}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Output Summary Sheet */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl border border-white/15 bg-charcoal p-7 text-cream shadow-xl sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bright">
            Indicative Estimate Range
          </p>
          <div className="mt-4 font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            {formatLakhs(minTotal)}{" "}
            <span className="text-cream/50">–</span>{" "}
            <span className="text-accent-bright">{formatLakhs(maxTotal)}</span>
          </div>

          <DimensionLine label="PLOT-TO-KEY SUMMARY" theme="dark" className="my-6" />

          <dl className="space-y-2.5 font-mono text-xs text-cream/80">
            <div className="flex justify-between">
              <dt className="text-cream/60">Plot Area</dt>
              <dd>{plotSize.toLocaleString("en-IN")} sq. ft.</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/60">Built-Up Area</dt>
              <dd>{builtUpArea.toLocaleString("en-IN")} sq. ft.</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/60">Finish Tier</dt>
              <dd className="text-accent-bright">{finish}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/60">Add-Ons</dt>
              <dd>{selectedExtras.length === 0 ? "None" : `${selectedExtras.length} selected`}</dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-cream/75">
            {estimatorFinishRates[finish].highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <Link
            href={quoteHref}
            data-cursor="key"
            className="btn-tape mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-cta px-6 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-accent-ink"
          >
            Get an Exact Quote
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-cream/60">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-bright" aria-hidden="true" />
            <span>
              *Indicative placeholder estimate only. Final turnkey cost depends on soil bearing report, site access, municipal sanction fees, and exact brand selections in your itemized BOQ.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
