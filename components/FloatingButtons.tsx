"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Click-to-call button (mobile only) */}
      <a
        href={siteConfig.phoneHref}
        aria-label={`Call ${siteConfig.name}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-charcoal text-cream shadow-lg shadow-black/30 transition-transform hover:scale-105 hover:border-accent md:hidden"
      >
        <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
      </a>

      {/* Floating WhatsApp button (all devices) */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Gowin Buildworks"
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-charcoal shadow-lg shadow-black/25 transition-all hover:scale-105 hover:bg-[#20BD5A]"
      >
        <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
