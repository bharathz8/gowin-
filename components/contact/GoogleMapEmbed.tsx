"use client";

import { siteConfig } from "@/lib/site-config";

export function GoogleMapEmbed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm">
      <iframe
        title="Gowin Buildworks Office Location in Bangalore"
        src={siteConfig.address.mapEmbedUrl}
        width="100%"
        height="380"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
