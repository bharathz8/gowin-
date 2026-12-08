interface DimensionLineProps {
  label?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function DimensionLine({
  label,
  theme = "light",
  className = "",
}: DimensionLineProps) {
  const isDark = theme === "dark";
  const lineColor = isDark ? "bg-white/20" : "bg-charcoal/20";
  const tickColor = isDark ? "bg-accent-bright/70" : "bg-blueprint/70";
  const textColor = isDark ? "text-cream/60" : "text-muted-dark";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 select-none ${className}`}
    >
      <span className={`h-2.5 w-px ${tickColor}`} />
      <span className={`h-px flex-1 ${lineColor}`} />
      {label && (
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${textColor}`}
        >
          {label}
        </span>
      )}
      {label && <span className={`h-px flex-1 ${lineColor}`} />}
      <span className={`h-2.5 w-px ${tickColor}`} />
    </div>
  );
}
