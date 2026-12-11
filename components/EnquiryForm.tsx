"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { enquirySchema, type EnquiryFormValues } from "@/lib/enquiry-schema";

interface EnquiryFormProps {
  defaultProjectType?: EnquiryFormValues["projectType"];
  defaultLocation?: string;
  defaultMessage?: string;
  theme?: "light" | "dark";
}

export function EnquiryForm({
  defaultProjectType = "Residential Construction",
  defaultLocation = "",
  defaultMessage = "",
  theme = "light",
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      projectType: defaultProjectType,
      plotLocation: defaultLocation,
      budgetRange: "₹60 Lakhs – ₹1 Crore",
      message: defaultMessage,
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setServerError(json.message || "Something went wrong. Please try again.");
        return;
      }
      setSubmitted(true);
      reset();
    } catch {
      setServerError("Network error. Please try again or reach us on WhatsApp.");
    }
  };

  const isDark = theme === "dark";
  const labelClass = `block text-xs font-semibold uppercase tracking-wider ${
    isDark ? "text-cream/80" : "text-charcoal/80"
  }`;
  const inputClass = `mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:border-accent focus:outline-none ${
    isDark
      ? "border-white/15 bg-charcoal text-cream placeholder:text-cream/40"
      : "border-cream-border bg-white text-charcoal placeholder:text-muted-dark/60"
  }`;

  if (submitted) {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className={`rounded-2xl border p-8 text-center ${
          isDark
            ? "border-white/15 bg-charcoal-light text-cream"
            : "border-cream-border bg-white text-charcoal"
        }`}
      >
        {/* Confetti-free House Lights Up Flourish */}
        <div className="mx-auto flex h-20 w-24 items-center justify-center">
          <svg
            viewBox="0 0 100 80"
            className="h-20 w-24"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="homeSuccessGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D4A955" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#B88A3B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <polygon
              points="15,40 50,14 85,40"
              fill="none"
              stroke="#B88A3B"
              strokeWidth="2.5"
            />
            <rect
              x="22"
              y="40"
              width="56"
              height="32"
              fill={isDark ? "#122B45" : "#F6F3EB"}
              stroke={isDark ? "#F6F3EB" : "#0B1F33"}
              strokeWidth="2"
            />
            <motion.rect
              x="32"
              y="48"
              width="14"
              height="14"
              initial={{ opacity: 0.2 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              fill="url(#homeSuccessGlow)"
              stroke="#B88A3B"
              strokeWidth="1.2"
            />
            <motion.rect
              x="54"
              y="48"
              width="14"
              height="24"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              fill="#B88A3B"
            />
          </svg>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-bright">
          Enquiry Logged • Plot In, Keys Soon
        </p>
        <h3 className="mt-2 font-serif text-3xl font-semibold">
          Welcome home.
        </h3>
        <p className={`mt-2 text-sm ${isDark ? "text-cream/75" : "text-muted-dark"}`}>
          Our engineering team has your project brief and will reach out within one business day to schedule your Bangalore site visit.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent-bright transition-colors hover:bg-accent-cta hover:text-white"
        >
          Submit Another Enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            placeholder="e.g. Rajesh Kumar"
            {...register("name")}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            placeholder="+91 98450 00000"
            {...register("phone")}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-location" className={labelClass}>
            Plot Location (Bangalore) *
          </label>
          <input
            id="enquiry-location"
            type="text"
            placeholder="e.g. Whitefield, JP Nagar"
            {...register("plotLocation")}
            className={inputClass}
          />
          {errors.plotLocation && (
            <p className="mt-1 text-xs text-red-500">{errors.plotLocation.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-type" className={labelClass}>
            Project Type *
          </label>
          <select id="enquiry-type" {...register("projectType")} className={inputClass}>
            <option value="Residential Construction">Residential Construction</option>
            <option value="Commercial Construction">Commercial Construction</option>
            <option value="Home Renovation">Home Renovation</option>
            <option value="Plumbing & Electrical">Plumbing & Electrical</option>
            <option value="Interior & Finishing">Interior & Finishing</option>
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-budget" className={labelClass}>
            Estimated Budget *
          </label>
          <select id="enquiry-budget" {...register("budgetRange")} className={inputClass}>
            <option value="Under ₹30 Lakhs">Under ₹30 Lakhs</option>
            <option value="₹30 – ₹60 Lakhs">₹30 – ₹60 Lakhs</option>
            <option value="₹60 Lakhs – ₹1 Crore">₹60 Lakhs – ₹1 Crore</option>
            <option value="₹1 Crore – ₹2 Crores">₹1 Crore – ₹2 Crores</option>
            <option value="Above ₹2 Crores">Above ₹2 Crores</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Project Brief *
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          placeholder="Share plot dimensions (e.g. 30×40 ft), timeline, or scope..."
          {...register("message")}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3.5 py-2 text-xs text-red-500">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-accent-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          <>
            Request Free Consultation
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
