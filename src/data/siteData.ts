export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Business" | "E-Commerce" | "SaaS & Apps";
  client: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceInr: number;
  priceUsd: number;
  days: number;
  popular?: boolean;
  features: string[];
}

export interface ScopeAddon {
  id: string;
  label: string;
  priceInr: number;
  priceUsd: number;
  extraDays: number;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "business-websites",
    title: "Custom Business Websites",
    badge: "Most Requested",
    description:
      "Bespoke, mobile-first company websites designed to earn instant trust and turn visitors into WhatsApp & form leads.",
    deliverables: [
      "Custom UI/UX tailored to your brand",
      "Direct WhatsApp & lead capture forms",
      "Technical SEO & 95+ Core Web Vitals",
    ],
    timeline: "5–10 days",
  },
  {
    id: "ecommerce-stores",
    title: "High-Converting E-Commerce",
    badge: "Growth Ready",
    description:
      "Fast online storefronts with crisp product galleries, smart category filters, cart drawers, and seamless payment integration.",
    deliverables: [
      "Product catalog, variants & quick cart",
      "Razorpay / Stripe / UPI-ready checkout",
      "WhatsApp order alerts & inventory flow",
    ],
    timeline: "10–18 days",
  },
  {
    id: "saas-web-apps",
    title: "SaaS & Custom Web Apps",
    badge: "Full-Stack",
    description:
      "Scalable Next.js & TypeScript web applications with dashboards, user authentication, APIs, and clean databases.",
    deliverables: [
      "Interactive client/admin dashboards",
      "Role-based auth & database architecture",
      "Vercel edge deployment & CI/CD",
    ],
    timeline: "2–4 weeks",
  },
  {
    id: "redesign-optimization",
    title: "Redesigns & Speed Upgrades",
    badge: "Performance",
    description:
      "Transform outdated, slow websites into sharp modern experiences that rank higher on Google and convert better on mobile.",
    deliverables: [
      "Complete UI modernization",
      "Image, bundle & Lighthouse optimization",
      "Zero-downtime domain & DNS migration",
    ],
    timeline: "4–7 days",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aurelia-atelier",
    title: "Aurelia Atelier Storefront",
    category: "E-Commerce",
    client: "Aurelia Lifestyle Goods",
    image: "/images/project-commerce.jpg",
    summary:
      "Luxury direct-to-consumer storefront built with instant product filtering, slide-out cart, and WhatsApp concierge checkout.",
    challenge:
      "Their previous template store took over 5 seconds to load on mobile and lost shoppers before checkout.",
    solution:
      "WebCraft engineered a custom Next.js storefront with pre-rendered collection pages, clean image optimization, and 1-tap WhatsApp sizing help.",
    impact: "2.4x faster mobile load speed and +64% checkout completion in 60 days.",
    metrics: [
      { label: "Lighthouse Score", value: "99 / 100" },
      { label: "Conversion Lift", value: "+64%" },
      { label: "Mobile LCP", value: "0.9s" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe / Razorpay"],
  },
  {
    id: "finpulse-analytics",
    title: "FinPulse Cloud Platform",
    category: "SaaS & Apps",
    client: "FinPulse Technologies",
    image: "/images/project-saas.jpg",
    summary:
      "Real-time revenue & cashflow analytics web application with responsive mobile views and modular executive widgets.",
    challenge:
      "Founders needed a unified marketing website plus an interactive product dashboard demo to close B2B trials.",
    solution:
      "Built a unified marketing site and live interactive workspace preview with role-based auth and instant Vercel edge caching.",
    impact: "38% increase in qualified B2B demo bookings within the first month.",
    metrics: [
      { label: "Demo Bookings", value: "+38%" },
      { label: "Uptime", value: "99.98%" },
      { label: "Build Time", value: "16 Days" },
    ],
    stack: ["Next.js App Router", "React 19", "PostgreSQL", "Vercel"],
  },
  {
    id: "monolith-studio",
    title: "Monolith Architecture Studio",
    category: "Business",
    client: "Monolith Design Partners",
    image: "/images/hero-studio.jpg",
    summary:
      "Editorial dark-mode showcase website for an architectural studio featuring interactive project briefs and direct WhatsApp booking.",
    challenge:
      "A cluttered PDF portfolio was holding back high-ticket residential and commercial inquiries.",
    solution:
      "Crafted a gallery-grade digital flagship with project scope estimators, crisp responsive layouts, and instant consultation scheduling.",
    impact: "3x more inbound studio inquiries and immediate client credibility.",
    metrics: [
      { label: "Inbound Leads", value: "3.1x" },
      { label: "Performance", value: "100 / 100" },
      { label: "Launch Time", value: "7 Days" },
    ],
    stack: ["Next.js", "Tailwind CSS", "Custom SVG System", "Vercel Edge"],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "launchpad",
    name: "Launchpad Site",
    tagline: "Ideal for local businesses, consultants & personal brands.",
    priceInr: 14999,
    priceUsd: 249,
    days: 6,
    features: [
      "Up to 5 custom-designed sections / pages",
      "Direct WhatsApp chat & lead capture form",
      "Mobile-first responsive design",
      "On-page SEO & Vercel live deployment",
      "14 days post-launch support",
    ],
  },
  {
    id: "growth",
    name: "Growth Business",
    tagline: "Our flagship package for ambitious brands scaling leads & sales.",
    priceInr: 29999,
    priceUsd: 499,
    days: 10,
    popular: true,
    features: [
      "Multi-page custom architecture (up to 10 pages)",
      "Custom brand visuals & interactive estimators",
      "WhatsApp, CRM & email lead automation",
      "Speed optimization (95+ Core Web Vitals)",
      "30 days priority support with Atul",
    ],
  },
  {
    id: "webapp",
    name: "Custom Store / Web App",
    tagline: "Full-stack e-commerce or SaaS platforms engineered from scratch.",
    priceInr: 54999,
    priceUsd: 899,
    days: 18,
    features: [
      "Custom dashboard, auth & database setup",
      "E-commerce catalog, cart & payment gateway",
      "Admin panel for content & order control",
      "Automated GitHub → Vercel CI/CD pipeline",
      "60 days dedicated maintenance & scaling",
    ],
  },
];

export const SCOPE_ADDONS: ScopeAddon[] = [
  {
    id: "booking",
    label: "Appointment / Call Booking Flow",
    priceInr: 4000,
    priceUsd: 60,
    extraDays: 2,
  },
  {
    id: "cms",
    label: "Blog / Case Studies CMS",
    priceInr: 5000,
    priceUsd: 75,
    extraDays: 2,
  },
  {
    id: "payments",
    label: "Razorpay / Stripe Payment Checkout",
    priceInr: 7000,
    priceUsd: 110,
    extraDays: 3,
  },
  {
    id: "brand-kit",
    label: "Custom SVG Logo & Social Media Assets",
    priceInr: 3500,
    priceUsd: 50,
    extraDays: 1,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "15-Min Discovery on WhatsApp",
    description:
      "You message Atul directly on WhatsApp (8288837976) with your business goals, references, and target launch date. Zero middlemen.",
  },
  {
    step: "02",
    title: "Architecture & Visual Direction",
    description:
      "WebCraft maps out your page structure, copywriting hierarchy, interactive buttons, and bespoke brand visuals.",
  },
  {
    step: "03",
    title: "Hand-Crafted Code & Live Preview",
    description:
      "Every component is written in clean Next.js + TypeScript and hosted on a live Vercel preview link so you can test every click in real time.",
  },
  {
    step: "04",
    title: "Domain Launch & Ongoing Care",
    description:
      "We connect your custom domain, SSL, analytics, and WhatsApp lead routing—and stay one message away as your business grows.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Atul delivered our entire company site in 7 days. Every button, form, and WhatsApp integration worked flawlessly from day one—our inquiries doubled the same month.",
    author: "Rohan Mehta",
    role: "Founder, Apex Dental Studio",
  },
  {
    quote:
      "Unlike big agencies where you wait weeks for a reply, talking directly with Atul on WhatsApp made iterations effortless. The final site looks like a top global brand.",
    author: "Priya Kapoor",
    role: "Creative Director, Aurelia Goods",
  },
  {
    quote:
      "Clean code, 99 Lighthouse performance, and zero template feel. WebCraft is our go-to partner whenever we launch a new digital product.",
    author: "Vikram Nair",
    role: "Co-founder, FinPulse Tech",
  },
];

export const FAQS = [
  {
    q: "How fast can Atul build and launch my website?",
    a: "Most custom business websites go live in 5–10 days. E-commerce stores and full-stack web apps typically take 2–3 weeks depending on features and integrations.",
  },
  {
    q: "Do I talk directly to the developer or an account manager?",
    a: "You work directly with Atul, the founder and lead developer of WebCraft, via WhatsApp (8288837976) or scheduled calls—ensuring fast answers and zero miscommunication.",
  },
  {
    q: "Are websites built using templates or written from scratch?",
    a: "Every WebCraft site is custom-coded with modern Next.js, React, TypeScript, and Tailwind CSS, giving you top speed, clean SEO structure, and full ownership of your GitHub repository.",
  },
  {
    q: "Will my website include WhatsApp buttons, mobile optimization, and hosting setup?",
    a: "Yes. Direct WhatsApp click-to-chat integration, mobile-first responsiveness, domain connection, SSL, and production deployment on Vercel are included.",
  },
  {
    q: "Can I request changes after the website goes live?",
    a: "Absolutely. Every package includes post-launch support, and you can message Atul on WhatsApp anytime for new pages, features, or seasonal updates.",
  },
];
