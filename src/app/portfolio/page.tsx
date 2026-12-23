import type { Metadata } from "next";
import Link from "next/link";
import PortfolioGallery from "@/components/PortfolioGallery";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import {
  ArrowRightIcon,
  BrandLogo,
  WHATSAPP_NUMBER_DISPLAY,
  WhatsAppIcon,
  buildWhatsAppUrl,
} from "@/components/Icons";
import { LIVE_PORTFOLIO_SITES } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Client Portfolio — 12 Live Websites | WebCraft by Atul",
  description:
    "Explore 12 live websites built by WebCraft across Dental Clinics, Hospitals, Luxury Event Management, Catering, and Fitness Studios.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#06080d] text-[#f5f7fa]">
      {/* Sticky Portfolio Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080d]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Back to WebCraft Home">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/5 hover:text-white sm:inline-flex"
            >
              Back to Home
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hi Atul! I browsed your WebCraft portfolio page and would like to build a website for my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Hero */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {LIVE_PORTFOLIO_SITES.length} Live Customer Websites
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
              WebCraft Client{" "}
              <span className="text-amber-300">Portfolio Showcase</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Browse live production websites delivered for dental clinics,
              hospitals, luxury event planners, caterers, and fitness brands. Click
              any card to open the live website or message Atul on WhatsApp to
              build something similar.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl border border-white/10 bg-[#0d111a] px-4 py-3 text-center">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-amber-300">
                12
              </div>
              <div className="text-[11px] text-slate-400">Live Sites</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d111a] px-4 py-3 text-center">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-emerald-300">
                100%
              </div>
              <div className="text-[11px] text-slate-400">Mobile Ready</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d111a] px-4 py-3 text-center">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                3
              </div>
              <div className="text-[11px] text-slate-400">Industries</div>
            </div>
          </div>
        </div>

        {/* Interactive Filterable Grid */}
        <PortfolioGallery />

        {/* Bottom CTA */}
        <section className="mt-20 overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#131926] via-[#0d111a] to-[#090d16] p-8 text-center sm:p-12">
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-300">
            Want Your Business Here?
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-4xl">
            Ready to Launch a Website Like These?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Message Atul directly on WhatsApp with your business name and category
            to get a custom design, fast delivery, and live Vercel deployment.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={buildWhatsAppUrl(
                "Hi Atul! I saw your live WebCraft portfolio page and want to discuss a custom website for my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
            <Link
              href="/#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <span>View Pricing</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
