export function NorthArrow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${className}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path d="M12 3.5L15.5 14L12 11.8L8.5 14L12 3.5Z" fill="#B88A3B" />
      </svg>
      <span>N / BLR</span>
    </div>
  );
}

export function ScaleBar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex flex-col gap-1 font-mono text-[9px] uppercase tracking-[0.18em] ${className}`}
    >
      <div className="flex h-1.5 w-28 border border-current/40">
        <span className="w-1/4 bg-current/70" />
        <span className="w-1/4 bg-transparent" />
        <span className="w-1/4 bg-current/70" />
        <span className="w-1/4 bg-transparent" />
      </div>
      <div className="flex justify-between text-[8px]">
        <span>0</span>
        <span>10</span>
        <span>20 FT</span>
      </div>
    </div>
  );
}
