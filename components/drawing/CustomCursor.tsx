"use client";

import { useEffect, useRef, useState } from "react";
import { KeyRound } from "lucide-react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isKeyMode, setIsKeyMode] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastX = useRef(0);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    const onMouseMove = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      const dx = Math.max(-18, Math.min(18, e.clientX - lastX.current));
      lastX.current = e.clientX;
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) rotate(${dx * 0.9}deg)`;

      const target = e.target as HTMLElement | null;
      const keyTrigger = target?.closest('[data-cursor="key"], button[type="submit"]');
      setIsKeyMode(Boolean(keyTrigger));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.clearTimeout(enableTimer);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-3 -mt-3 transition-transform duration-75 ease-out"
    >
      {isKeyMode ? (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-accent bg-charcoal/90 text-accent-bright shadow-lg">
          <KeyRound className="h-4 w-4" />
        </div>
      ) : (
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
          <circle cx="12" cy="8" r="5" stroke="#B88A3B" strokeWidth="1.25" />
          <line x1="12" y1="0" x2="12" y2="16" stroke="#B88A3B" strokeWidth="1" />
          <line x1="4" y1="8" x2="20" y2="8" stroke="#B88A3B" strokeWidth="1" />
          <path d="M12 27L15 20H9L12 27Z" fill="#B88A3B" />
        </svg>
      )}
    </div>
  );
}
