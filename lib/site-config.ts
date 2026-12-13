export const siteConfig = {
  name: "Gowin Buildworks",
  tagline: "Plot in. Keys out.",
  description:
    "Plot in. Keys out. Turnkey home construction in Bangalore, backed by 25 years of building experience. New homes, renovations, plumbing and electrical.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gowin-buildworks.vercel.app",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",

  // PENDING OWNER CONFIRMATION — keep false until real owner note, client quotes, and verified metrics are supplied
  showFounderNote: false,
  showTestimonials: false,
  showStats: false,

  // Confirmed Contact Details
  phone: "+91 99458 90021",
  phoneHref: "tel:+919945890021",
  whatsappNumber: "919945890021",
  whatsappMessage: "Hi Gowin Buildworks, I'd like to discuss a project.",
  // PENDING OWNER CONFIRMATION of spelling
  email: "contact@gowinbuildworkers.com",
  // PENDING days of the week
  workingHours: "9:00 AM – 7:00 PM",
  address: {
    // PENDING full street address and PIN code
    display: "Jayanagar, Bangalore",
    neighborhood: "Jayanagar",
    city: "Bangalore",
    state: "Karnataka",
    country: "IN",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31108.45!2d77.5838!3d12.9250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15986765d7d9%3A0xbba2fea7014e5087!2sJayanagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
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
  heroPosterUrl: "/images/hero-poster.webp",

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

  // PENDING OWNER CONFIRMATION — only rendered when showStats is true
  stats: [
    { value: 25, suffix: " Yrs", label: "Hands-On Building Experience" },
  ] as ReadonlyArray<{
    value: number;
    suffix: string;
    label: string;
    decimals?: number;
  }>,

  // Copyright Year
  copyrightYear: 2026,
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}
