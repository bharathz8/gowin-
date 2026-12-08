"use client";

import { useSearchParams } from "next/navigation";
import { KeyTurnHandover } from "@/components/home/KeyTurnHandover";

export function ContactHandoverPanel() {
  const searchParams = useSearchParams();
  const estimate = searchParams.get("estimate");

  return (
    <KeyTurnHandover
      theme="light"
      defaultOpen={Boolean(estimate)}
      defaultMessage={
        estimate
          ? `Indicative Plot-to-Key Estimate: ${estimate}. Please schedule a site consultation.`
          : ""
      }
    />
  );
}
