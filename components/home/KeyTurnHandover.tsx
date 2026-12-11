"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import type { EnquiryFormValues } from "@/lib/enquiry-schema";

interface KeyTurnHandoverProps {
  defaultOpen?: boolean;
  defaultProjectType?: EnquiryFormValues["projectType"];
  defaultLocation?: string;
  defaultMessage?: string;
  theme?: "light" | "dark";
}

export function KeyTurnHandover({
  defaultOpen = false,
  defaultProjectType,
  defaultLocation,
  defaultMessage,
  theme = "dark",
}: KeyTurnHandoverProps) {
  const [phase, setPhase] = useState<"locked" | "turning" | "open">(
    defaultOpen ? "open" : "locked"
  );

  const handleTurnKey = () => {
    if (phase !== "locked") return;
    setPhase("turning");
    window.setTimeout(() => {
      setPhase("open");
    }, 650);
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-6 shadow-2xl sm:p-8 ${
        isDark
          ? "border-white/15 bg-charcoal-light text-cream"
          : "border-charcoal/15 bg-white text-charcoal"
      }`}
    >
      <AnimatePresence mode="wait">
        {phase !== "open" ? (
          <motion.div
            key="door-locked"
            initial={{ opacity: 0.95 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center py-6 text-center"
          >
            {/* Architectural Door Illustration with Keyhole */}
            <div className="relative flex h-64 w-48 items-center justify-center">
              {/* Door Frame */}
              <div
                className={`relative h-full w-full rounded-t-xl border-2 p-2 ${
                  isDark ? "border-white/25 bg-charcoal" : "border-charcoal/25 bg-cream"
                }`}
              >
                {/* Swinging Door Leaf */}
                <motion.div
                  animate={
                    phase === "turning"
                      ? { rotateY: -35, transformOrigin: "left center" }
                      : { rotateY: 0, transformOrigin: "left center" }
                  }
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex h-full w-full flex-col items-center justify-center rounded-t-lg border ${
                    isDark
                      ? "border-white/15 bg-charcoal-light"
                      : "border-charcoal/15 bg-white"
                  }`}
                >
                  {/* Architectural Panel Lines */}
                  <div
                    aria-hidden="true"
                    className={`h-24 w-28 border ${
                      isDark ? "border-white/10" : "border-charcoal/10"
                    }`}
                  />

                  {/* Keyhole Lock */}
                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-1">
                    <motion.div
                      animate={
                        phase === "turning"
                          ? { rotate: 90, x: -4 }
                          : { rotate: 0, x: 0 }
                      }
                      transition={{ duration: 0.35 }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-accent bg-accent/15 text-accent-bright"
                    >
                      <KeyRound className="h-4 w-4" aria-hidden="true" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bright">
              Gowin BuildWorks • Bangalore
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold">
              Request a Project Estimate
            </h3>
            <p
              className={`mt-2 max-w-sm text-sm ${
                isDark ? "text-cream/75" : "text-muted-dark"
              }`}
            >
              Turn the key to share your property details and discuss the scope and estimate for your project.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                data-cursor="key"
                onClick={handleTurnKey}
                className="btn-tape inline-flex items-center gap-2 rounded-lg bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-accent-ink"
              >
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                Turn the Key
              </button>
              <button
                type="button"
                onClick={() => setPhase("open")}
                className={`text-xs font-medium underline underline-offset-4 ${
                  isDark ? "text-cream/70 hover:text-cream" : "text-muted-dark hover:text-charcoal"
                }`}
              >
                Open form directly
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="door-open"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-5 flex items-center justify-between border-b border-current/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-bright">
                Unlocked / Project Brief
              </span>
              {!defaultOpen && (
                <button
                  type="button"
                  onClick={() => setPhase("locked")}
                  className="font-mono text-[10px] uppercase tracking-wider opacity-60 hover:opacity-100"
                >
                  Close Door
                </button>
              )}
            </div>
            <EnquiryForm
              theme={theme}
              defaultProjectType={defaultProjectType}
              defaultLocation={defaultLocation}
              defaultMessage={defaultMessage}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
