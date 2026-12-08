export const siteConfig = {
  name: "Gowin Buildworks",
  tagline: "Turnkey Home Construction in Bangalore",
  description:
    "Gowin Buildworks is a premier turnkey home construction company in Bangalore delivering architectural design, residential and commercial construction, renovation, plumbing, electrical, and interior finishing under one roof.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gowinbuildworks.com",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",

  // Contact Details (Replace with actual business details)
  phone: "+91 98450 00000",
  phoneHref: "tel:+919845000000",
  whatsappNumber: "919845000000",
  whatsappMessage:
    "Hello Gowin Buildworks, I would like to discuss a construction project in Bangalore.",
  email: "hello@gowinbuildworks.com",
  workingHours: "Mon – Sat: 9:30 AM – 6:30 PM IST",
  address: {
    line1: "No. 42, 100 Feet Road, Indiranagar",
    line2: "Bengaluru, Karnataka 560038",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560038",
    country: "IN",
    // Google Maps embed URL placeholder (Indiranagar, Bangalore)
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.001696423075!2d77.6387!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },

  // Social Links (Replace with actual profiles)
  social: {
    instagram: "https://instagram.com/gowinbuildworks",
    linkedin: "https://linkedin.com/company/gowinbuildworks",
    youtube: "https://youtube.com/@gowinbuildworks",
    facebook: "https://facebook.com/gowinbuildworks",
  },

  // Hero Media
  heroVideoUrl: "/hero_section_video.mp4",
  heroPosterUrl:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1080&q=72",

  // Navigation
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // Editable Placeholder Stats (Replace with verified company metrics)
  stats: [
    { value: 120, suffix: "+", label: "Projects Delivered (Placeholder)" },
    { value: 4.8, suffix: " Lakh", label: "Sq. Ft. Built (Placeholder)", decimals: 1 },
    { value: 98, suffix: "%", label: "On-Schedule Handovers (Placeholder)" },
    { value: 12, suffix: "+ Yrs", label: "Engineering Experience (Placeholder)" },
  ],

  // Copyright Year
  copyrightYear: 2026,
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}
