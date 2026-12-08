interface SheetLabelProps {
  sheet: string;
  title: string;
  revision?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function SheetLabel({
  sheet,
  title,
  revision = "REV 01",
  theme = "light",
  className = "",
}: SheetLabelProps) {
  const isDark = theme === "dark";
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] ${className}`}
    >
      <span
        className={`rounded border px-2 py-0.5 font-semibold ${
          isDark
            ? "border-accent-bright/50 bg-accent/10 text-accent-bright"
            : "border-accent-ink/40 bg-accent/10 text-accent-ink"
        }`}
      >
        {sheet}
      </span>
      <span className={isDark ? "text-cream/80" : "text-charcoal/80"}>
        / {title}
      </span>
      <span
        className={`hidden border-l pl-2.5 sm:inline ${
          isDark
            ? "border-white/15 text-cream/55"
            : "border-charcoal/15 text-muted-dark"
        }`}
      >
        {revision}
      </span>
    </div>
  );
}
