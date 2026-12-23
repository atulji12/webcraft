export const WEBCRAFT = {
  name: "WebCraft by Atul",
  founder: "Atul",
  tagline: "Creative Websites. Smart Marketing. Real Digital Growth.",
  phoneDisplay: "+91 8288837976",
  phoneHref: "tel:+918288837976",
  whatsappBaseUrl: "https://wa.me/918288837976",
  websiteUrl: "https://webcraft-fawn-eta.vercel.app/",
  defaultWhatsAppMessage:
    "Hello Atul! I visited WebCraft by Atul and would like a free consultation to grow my business online.",
} as const;

export function buildAgencyWhatsAppUrl(message?: string): string {
  const text = message?.trim() || WEBCRAFT.defaultWhatsAppMessage;
  return `${WEBCRAFT.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

/**
 * Editable statistics displayed in the About section.
 * Update values to reflect your verified figures.
 */
export const EDITABLE_STATS = [
  { label: "Live Websites Built", value: "12+", note: "Editable portfolio count" },
  { label: "Core Digital Services", value: "7", note: "Web, Ads, Social & SEO" },
  { label: "Direct Support", value: "1-on-1", note: "Direct with Atul" },
  { label: "Mobile Responsive", value: "100%", note: "Every launch tested" },
];

export interface AgencyService {
  id: string;
  title: string;
  shortDesc: string;
  iconKey:
    | "code"
    | "search"
    | "megaphone"
    | "instagram"
    | "mapPin"
    | "trendingUp"
    | "sparkles";
  accent: string;
  items: string[];
  whatsappMessage: string;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: "website-development",
    title: "Website Development",
    shortDesc:
      "Fast, modern, conversion-focused websites built with Next.js and mobile-first UX.",
    iconKey: "code",
    accent: "from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-cyan-300",
    items: [
      "Business Websites",
      "Landing Pages",
      "Portfolio Websites",
      "Responsive Website Design",
      "Website Redesign",
    ],
    whatsappMessage:
      "Hello Atul! I am interested in Website Development services from WebCraft by Atul. Please share details and pricing.",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    shortDesc:
      "High-intent search and display campaigns focused on capturing ready-to-buy customers.",
    iconKey: "search",
    accent: "from-cyan-500/20 to-sky-500/20 border-cyan-400/30 text-sky-300",
    items: [
      "Google Search Ads",
      "Display Ads",
      "Lead Generation Campaigns",
      "Keyword Research",
      "Campaign Optimization",
    ],
    whatsappMessage:
      "Hello Atul! I want to enquire about Google Ads campaign management for my business.",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    shortDesc:
      "Targeted Facebook and Instagram ad funnels engineered for leads, awareness, and retargeting.",
    iconKey: "megaphone",
    accent: "from-purple-500/20 to-blue-500/20 border-purple-400/30 text-purple-300",
    items: [
      "Facebook Ads",
      "Instagram Ads",
      "Lead Generation",
      "Brand Awareness Campaigns",
      "Retargeting Campaigns",
    ],
    whatsappMessage:
      "Hello Atul! I want to run Meta Ads (Facebook & Instagram Ads) for my business. Please share details.",
  },
  {
    id: "social-media-management",
    title: "Instagram & Social Media Management",
    shortDesc:
      "Consistent branding, content planning, reels, and active page management that builds trust.",
    iconKey: "instagram",
    accent: "from-fuchsia-500/20 to-purple-500/20 border-fuchsia-400/30 text-fuchsia-300",
    items: [
      "Instagram Business Page Setup",
      "Instagram Page Handling",
      "Content Planning",
      "Post & Reel Management",
      "Caption & Hashtag Strategy",
      "Facebook Page Management",
    ],
    whatsappMessage:
      "Hello Atul! I am looking for Instagram & Social Media Management services for my brand.",
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile",
    shortDesc:
      "Rank locally on Google Maps and turn nearby searches into phone calls and walk-ins.",
    iconKey: "mapPin",
    accent: "from-emerald-500/20 to-cyan-500/20 border-emerald-400/30 text-emerald-300",
    items: [
      "Google Business Profile Setup",
      "Profile Optimization",
      "Verification Assistance",
      "Google Maps Visibility",
      "Local Business SEO",
    ],
    whatsappMessage:
      "Hello Atul! I need help setting up and optimizing my Google Business Profile for local visibility.",
  },
  {
    id: "seo-services",
    title: "SEO Services",
    shortDesc:
      "Structured on-page, technical, and local SEO built to strengthen organic search rankings.",
    iconKey: "trendingUp",
    accent: "from-blue-500/20 to-indigo-500/20 border-indigo-400/30 text-indigo-300",
    items: [
      "On-Page SEO",
      "Technical SEO",
      "Local SEO",
      "Keyword Research",
      "Google Search Optimization",
    ],
    whatsappMessage:
      "Hello Atul! I want to enquire about SEO Services to improve my website's Google rankings.",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDesc:
      "Full-funnel brand promotion and consulting uniting web, ads, and social growth.",
    iconKey: "sparkles",
    accent: "from-cyan-500/20 to-purple-500/20 border-cyan-400/30 text-cyan-200",
    items: [
      "Online Brand Promotion",
      "Marketing Strategy",
      "Business Lead Generation",
      "Social Media Marketing",
      "Digital Growth Consulting",
    ],
    whatsappMessage:
      "Hello Atul! I would like a Digital Marketing consultation to promote my business online.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Creative & Modern Designs",
    description:
      "Agency-grade interfaces crafted from scratch — never cluttered generic templates.",
  },
  {
    title: "Affordable Solutions",
    description:
      "Transparent, business-friendly pricing tailored for startups, clinics, and local brands.",
  },
  {
    title: "Mobile-Friendly Websites",
    description:
      "Pixel-sharp layouts engineered for seamless viewing and enquiries on every phone screen.",
  },
  {
    title: "Business-Focused Strategies",
    description:
      "Every page, ad campaign, and CTA is structured to turn visitors into real leads.",
  },
  {
    title: "Direct Communication",
    description:
      "Work directly with Atul on WhatsApp — zero agency delays or middlemen.",
  },
  {
    title: "Reliable Support",
    description:
      "Ongoing updates, campaign check-ins, and dependable post-launch assistance.",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand Your Business",
    description:
      "We discuss your goals, target audience, services, and competitors to define what success looks like.",
  },
  {
    step: "02",
    title: "Plan & Strategy",
    description:
      "Structure your website architecture, messaging, ad funnel, or social content calendar with clarity.",
  },
  {
    step: "03",
    title: "Design & Execute",
    description:
      "Craft bespoke visuals, clean Next.js code, high-converting ad creatives, and optimized campaigns.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description:
      "Deploy live, connect WhatsApp & tracking, monitor performance, and refine for continuous growth.",
  },
];

/**
 * Editable testimonials data — replace placeholders with verified client feedback.
 */
export const EDITABLE_TESTIMONIALS = [
  {
    id: "sample-1",
    client: "Sample Client Placeholder — Healthcare Clinic",
    role: "Replace with verified client review",
    quote:
      "This carousel is ready for your real client reviews. Paste verified feedback from your dental, hospital, or clinic clients here.",
  },
  {
    id: "sample-2",
    client: "Sample Client Placeholder — Event & Catering Brand",
    role: "Replace with verified client review",
    quote:
      "Highlight how your custom website, WhatsApp lead flow, or Instagram marketing helped an event brand book more enquiries.",
  },
  {
    id: "sample-3",
    client: "Sample Client Placeholder — Local Business Owner",
    role: "Replace with verified client review",
    quote:
      "Share authentic client results from Google Business Profile optimization, Meta Ads, or website redesign projects.",
  },
];
