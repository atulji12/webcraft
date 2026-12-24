export type PortfolioFilterCategory =
  | "All Projects"
  | "Business Websites"
  | "Healthcare"
  | "Fitness"
  | "Wedding & Events"
  | "Other";

export interface PortfolioProject {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: Exclude<PortfolioFilterCategory, "All Projects">;
  description: string;
  /** Optional fallback image URL or local path in /public/images/ if iframe embedding is blocked. */
  previewImage: string;
  featured: boolean;
  accentGradient: string;
  badgeClass: string;
}

export const PORTFOLIO_FILTER_CATEGORIES: PortfolioFilterCategory[] = [
  "All Projects",
  "Business Websites",
  "Healthcare",
  "Fitness",
  "Wedding & Events",
  "Other",
];

/**
 * Centralized editable portfolio database.
 * Add, edit, or remove projects directly in this array.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "shiv-shambhu-property-advisor",
    name: "Shiv Shambhu Property Advisor",
    url: "https://shiv-shambhu-property-advisor.vercel.app/",
    domain: "shiv-shambhu-property-advisor.vercel.app",
    category: "Business Websites",
    description:
      "Premium navy-blue and gold real estate website for Ludhiana with live property filters, multi-photo detail galleries, Google Maps, WhatsApp integration, and an SQLite-powered admin dashboard.",
    previewImage: "/images/hero-studio.jpg",
    featured: true,
    accentGradient: "from-[#142B49] via-[#10223A] to-[#0a0f1c]",
    badgeClass: "border-[#D5AC65]/45 bg-[#D5AC65]/15 text-[#E8C988]",
  },
  {
    id: "kailash-caterers-events",
    name: "Kailash Caterers & Events",
    url: "https://kailash-caterers-events.vercel.app/",
    domain: "kailash-caterers-events.vercel.app",
    category: "Wedding & Events",
    description:
      "Premium catering and grand event management website crafted for menus, setups, and celebration enquiries.",
    previewImage: "/images/hero-studio.jpg",
    featured: true,
    accentGradient: "from-amber-950/80 via-[#151320] to-[#0a0f1c]",
    badgeClass: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  },
  {
    id: "grase-events",
    name: "Grase Events – Man With A Plan",
    url: "https://grase-events.vercel.app/",
    domain: "grase-events.vercel.app",
    category: "Wedding & Events",
    description:
      "Luxury wedding planning agency website featuring dark editorial layouts, portfolio filters, and WhatsApp booking.",
    previewImage: "/images/project-commerce.jpg",
    featured: true,
    accentGradient: "from-rose-950/80 via-[#161224] to-[#0a0f1c]",
    badgeClass: "border-rose-400/35 bg-rose-400/10 text-rose-300",
  },
  {
    id: "sood-dental-clinic",
    name: "Sood Dental Clinic & Implant Centre",
    url: "https://sood-dental-clinic.vercel.app/",
    domain: "sood-dental-clinic.vercel.app",
    category: "Healthcare",
    description:
      "Sophisticated midnight-blue and champagne-gold dental clinic site with service cards, lightbox gallery, and appointment form.",
    previewImage: "/images/project-saas.jpg",
    featured: true,
    accentGradient: "from-blue-950/85 via-[#10182b] to-[#0a0f1c]",
    badgeClass: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  },
  {
    id: "kosmoss",
    name: "Kosmoss",
    url: "https://kosmoss-xi.vercel.app/",
    domain: "kosmoss-xi.vercel.app",
    category: "Business Websites",
    description:
      "Contemporary brand website built for sharp visual storytelling, fast loading, and effortless mobile navigation.",
    previewImage: "/images/hero-studio.jpg",
    featured: true,
    accentGradient: "from-purple-950/80 via-[#121226] to-[#0a0f1c]",
    badgeClass: "border-purple-400/35 bg-purple-400/10 text-purple-300",
  },
  {
    id: "arthrojoint-clinic",
    name: "ArthroJoint Clinic",
    url: "https://arthrojoint-clinic.vercel.app/",
    domain: "arthrojoint-clinic.vercel.app",
    category: "Healthcare",
    description:
      "Orthopaedic and joint care website designed for treatment clarity, doctor trust, and direct consultation calls.",
    previewImage: "/images/project-saas.jpg",
    featured: true,
    accentGradient: "from-cyan-950/80 via-[#0e1b29] to-[#0a0f1c]",
    badgeClass: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  },
  {
    id: "apexx-hospital-sohna",
    name: "Apexx Hospital Sohna",
    url: "https://apexx-hospital-sohna.vercel.app/",
    domain: "apexx-hospital-sohna.vercel.app",
    category: "Healthcare",
    description:
      "Multi-speciality hospital digital platform built for department navigation, patient credibility, and appointment enquiries.",
    previewImage: "/images/project-saas.jpg",
    featured: true,
    accentGradient: "from-sky-950/80 via-[#0e1a2b] to-[#0a0f1c]",
    badgeClass: "border-sky-400/35 bg-sky-400/10 text-sky-300",
  },
  {
    id: "the-negiz-fitness",
    name: "The Negiz Fitness",
    url: "https://the-negiz-fitness.vercel.app/",
    domain: "the-negiz-fitness.vercel.app",
    category: "Fitness",
    description:
      "High-energy gym and fitness studio site highlighting training programs, memberships, and strong mobile CTAs.",
    previewImage: "/images/project-commerce.jpg",
    featured: true,
    accentGradient: "from-emerald-950/80 via-[#0d1f1c] to-[#0a0f1c]",
    badgeClass: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
  {
    id: "shri-harkrishan-ji-dental-clinic",
    name: "Shri Harkrishan Ji Dental Clinic",
    url: "https://shri-harkrishan-ji-dental-clinic.vercel.app/",
    domain: "shri-harkrishan-ji-dental-clinic.vercel.app",
    category: "Healthcare",
    description:
      "Welcoming dental practice website highlighting services, patient comfort, and direct WhatsApp/call booking.",
    previewImage: "/images/project-saas.jpg",
    featured: false,
    accentGradient: "from-teal-950/80 via-[#0d1d22] to-[#0a0f1c]",
    badgeClass: "border-teal-400/35 bg-teal-400/10 text-teal-300",
  },
  {
    id: "kumar-dental-clinic",
    name: "Kumar Dental Clinic",
    url: "https://kumar-dental-clinic-ten.vercel.app/",
    domain: "kumar-dental-clinic-ten.vercel.app",
    category: "Healthcare",
    description:
      "Modern dental care website with structured treatments, responsive pages, and quick patient enquiry flow.",
    previewImage: "/images/project-saas.jpg",
    featured: false,
    accentGradient: "from-indigo-950/80 via-[#10172b] to-[#0a0f1c]",
    badgeClass: "border-indigo-400/35 bg-indigo-400/10 text-indigo-300",
  },
  {
    id: "dubay-dental-clinic",
    name: "Dubay Dental Clinic",
    url: "https://dubay-dental-clinic.vercel.app/",
    domain: "dubay-dental-clinic.vercel.app",
    category: "Healthcare",
    description:
      "Clean, trustworthy dental clinic site built for local visibility and effortless mobile consultation requests.",
    previewImage: "/images/project-saas.jpg",
    featured: false,
    accentGradient: "from-blue-950/80 via-[#10172b] to-[#0a0f1c]",
    badgeClass: "border-blue-400/35 bg-blue-400/10 text-blue-300",
  },
  {
    id: "gold-dental-clinic",
    name: "Gold Dental Clinic",
    url: "https://gold-dental-clinic.vercel.app/",
    domain: "gold-dental-clinic.vercel.app",
    category: "Healthcare",
    description:
      "Luxury-inspired dental practice flagship crafted to elevate brand trust and simplify appointment booking.",
    previewImage: "/images/project-commerce.jpg",
    featured: false,
    accentGradient: "from-amber-950/75 via-[#18161a] to-[#0a0f1c]",
    badgeClass: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  },
  {
    id: "dent-o-care",
    name: "Dent-O-Care",
    url: "https://dent-o-care-drab.vercel.app/",
    domain: "dent-o-care-drab.vercel.app",
    category: "Healthcare",
    description:
      "Approachable, fast-loading dental care website built around clear treatment info and instant WhatsApp enquiries.",
    previewImage: "/images/project-saas.jpg",
    featured: false,
    accentGradient: "from-cyan-950/75 via-[#0f1c24] to-[#0a0f1c]",
    badgeClass: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  },
];
