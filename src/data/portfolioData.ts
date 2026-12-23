export type PortfolioCategory =
  | "All"
  | "Healthcare & Dental"
  | "Events & Catering"
  | "Fitness & Lifestyle";

export interface LivePortfolioSite {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: Exclude<PortfolioCategory, "All">;
  tag: string;
  description: string;
  accentGradient: string;
  accentBorder: string;
  badgeColor: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Healthcare & Dental",
  "Events & Catering",
  "Fitness & Lifestyle",
];

export const LIVE_PORTFOLIO_SITES: LivePortfolioSite[] = [
  {
    id: "kailash-caterers-events",
    name: "Kailash Caterers & Events",
    url: "https://kailash-caterers-events.vercel.app/",
    domain: "kailash-caterers-events.vercel.app",
    category: "Events & Catering",
    tag: "Catering & Events",
    description:
      "Full-service catering and grand event management website crafted for inquiries, menus, and celebration bookings.",
    accentGradient: "from-amber-950/70 via-[#1a120b] to-[#0d111a]",
    accentBorder: "hover:border-amber-400/50",
    badgeColor: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  {
    id: "grase-events",
    name: "Grase Events – Man With A Plan",
    url: "https://grase-events.vercel.app/",
    domain: "grase-events.vercel.app",
    category: "Events & Catering",
    tag: "Luxury Wedding Planner",
    description:
      "Midnight-black, burgundy, and champagne-gold event management experience with filterable portfolio and WhatsApp booking.",
    accentGradient: "from-[#431c26]/80 via-[#191217] to-[#0d111a]",
    accentBorder: "hover:border-rose-300/50",
    badgeColor: "text-rose-200 border-rose-300/30 bg-rose-300/10",
  },
  {
    id: "sood-dental-clinic",
    name: "Sood Dental Clinic & Implant Centre",
    url: "https://sood-dental-clinic.vercel.app/",
    domain: "sood-dental-clinic.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental & Implants",
    description:
      "Premium midnight-blue and champagne-gold dental clinic website with 9 service cards, gallery lightbox, and WhatsApp booking.",
    accentGradient: "from-[#18283f]/90 via-[#111c2d] to-[#0d111a]",
    accentBorder: "hover:border-amber-300/50",
    badgeColor: "text-amber-200 border-amber-300/30 bg-amber-300/10",
  },
  {
    id: "kosmoss",
    name: "Kosmoss",
    url: "https://kosmoss-xi.vercel.app/",
    domain: "kosmoss-xi.vercel.app",
    category: "Fitness & Lifestyle",
    tag: "Modern Brand Website",
    description:
      "Sleek contemporary brand flagship built for visual storytelling, fast loading, and crisp mobile-first navigation.",
    accentGradient: "from-violet-950/75 via-[#131224] to-[#0d111a]",
    accentBorder: "hover:border-violet-400/50",
    badgeColor: "text-violet-300 border-violet-400/30 bg-violet-400/10",
  },
  {
    id: "arthrojoint-clinic",
    name: "ArthroJoint Clinic",
    url: "https://arthrojoint-clinic.vercel.app/",
    domain: "arthrojoint-clinic.vercel.app",
    category: "Healthcare & Dental",
    tag: "Orthopaedic Clinic",
    description:
      "Trusted orthopaedic and joint care digital presence featuring treatment clarity, doctor details, and direct consultation CTAs.",
    accentGradient: "from-cyan-950/75 via-[#0e1b24] to-[#0d111a]",
    accentBorder: "hover:border-cyan-400/50",
    badgeColor: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    id: "apexx-hospital-sohna",
    name: "Apexx Hospital Sohna",
    url: "https://apexx-hospital-sohna.vercel.app/",
    domain: "apexx-hospital-sohna.vercel.app",
    category: "Healthcare & Dental",
    tag: "Multi-Speciality Hospital",
    description:
      "Comprehensive hospital website designed for effortless department discovery, patient trust, and quick appointment access.",
    accentGradient: "from-sky-950/80 via-[#0e1926] to-[#0d111a]",
    accentBorder: "hover:border-sky-400/50",
    badgeColor: "text-sky-300 border-sky-400/30 bg-sky-400/10",
  },
  {
    id: "the-negiz-fitness",
    name: "The Negiz Fitness",
    url: "https://the-negiz-fitness.vercel.app/",
    domain: "the-negiz-fitness.vercel.app",
    category: "Fitness & Lifestyle",
    tag: "Gym & Fitness Studio",
    description:
      "High-energy fitness club site showcasing training programs, membership CTAs, and bold athletic visual hierarchy.",
    accentGradient: "from-emerald-950/75 via-[#0e1c17] to-[#0d111a]",
    accentBorder: "hover:border-emerald-400/50",
    badgeColor: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  },
  {
    id: "shri-harkrishan-ji-dental-clinic",
    name: "Shri Harkrishan Ji Dental Clinic",
    url: "https://shri-harkrishan-ji-dental-clinic.vercel.app/",
    domain: "shri-harkrishan-ji-dental-clinic.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental Clinic",
    description:
      "Clean, welcoming dental clinic website highlighting treatments, patient comfort, and easy click-to-call appointment enquiries.",
    accentGradient: "from-teal-950/75 via-[#0e1c1c] to-[#0d111a]",
    accentBorder: "hover:border-teal-400/50",
    badgeColor: "text-teal-300 border-teal-400/30 bg-teal-400/10",
  },
  {
    id: "kumar-dental-clinic",
    name: "Kumar Dental Clinic",
    url: "https://kumar-dental-clinic-ten.vercel.app/",
    domain: "kumar-dental-clinic-ten.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental Clinic",
    description:
      "Modern dental care website with structured services, mobile-responsive layout, and instant appointment inquiry flow.",
    accentGradient: "from-blue-950/75 via-[#0f172a] to-[#0d111a]",
    accentBorder: "hover:border-blue-400/50",
    badgeColor: "text-blue-300 border-blue-400/30 bg-blue-400/10",
  },
  {
    id: "dubay-dental-clinic",
    name: "Dubay Dental Clinic",
    url: "https://dubay-dental-clinic.vercel.app/",
    domain: "dubay-dental-clinic.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental Clinic",
    description:
      "Professional dental clinic flagship crafted for patient trust, clear service navigation, and fast local discovery.",
    accentGradient: "from-indigo-950/75 via-[#12162b] to-[#0d111a]",
    accentBorder: "hover:border-indigo-400/50",
    badgeColor: "text-indigo-300 border-indigo-400/30 bg-indigo-400/10",
  },
  {
    id: "gold-dental-clinic",
    name: "Gold Dental Clinic",
    url: "https://gold-dental-clinic.vercel.app/",
    domain: "gold-dental-clinic.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental Clinic",
    description:
      "Refined luxury-toned dental practice website built to elevate brand credibility and simplify patient enquiries.",
    accentGradient: "from-yellow-950/75 via-[#1c170d] to-[#0d111a]",
    accentBorder: "hover:border-yellow-400/50",
    badgeColor: "text-yellow-300 border-yellow-400/30 bg-yellow-400/10",
  },
  {
    id: "dent-o-care",
    name: "Dent-O-Care",
    url: "https://dent-o-care-drab.vercel.app/",
    domain: "dent-o-care-drab.vercel.app",
    category: "Healthcare & Dental",
    tag: "Dental Care",
    description:
      "Bright, approachable dental care website designed around clean treatment explanations and effortless appointment booking.",
    accentGradient: "from-emerald-950/70 via-[#0d1b1a] to-[#0d111a]",
    accentBorder: "hover:border-emerald-300/50",
    badgeColor: "text-emerald-200 border-emerald-300/30 bg-emerald-300/10",
  },
];
