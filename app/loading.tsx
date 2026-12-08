export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-charcoal pt-20">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream/60">
          Loading
        </p>
      </div>
    </div>
  );
}
