import type { ReactNode } from "react";

interface CropMarksProps {
  children: ReactNode;
  className?: string;
  theme?: "light" | "dark";
}

export function CropMarks({
  children,
  className = "",
  theme = "light",
}: CropMarksProps) {
  const markColor =
    theme === "dark" ? "border-white/30" : "border-blueprint/40";

  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r ${markColor}`}
      />
      {children}
    </div>
  );
}
