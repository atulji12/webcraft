import type { Metadata } from "next";
import { AgencyNavbar } from "@/components/AgencyNavbar";
import { AgencyPortfolio } from "@/components/AgencyPortfolio";
import { AgencyContact } from "@/components/AgencyContact";
import { AgencyFooter } from "@/components/AgencyFooter";
import { FloatingAgencyWhatsApp } from "@/components/AgencyWhatsApp";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Live Website Portfolio | WebCraft by Atul",
  description:
    "Browse 13 live websites built by WebCraft by Atul across Real Estate, Healthcare, Dental Clinics, Luxury Wedding & Events, Fitness, and Business Websites.",
};

export default function PortfolioPage() {
  return (
    <>
      <AgencyNavbar />
      <main className="w-full overflow-x-clip pt-20">
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1 font-mono text-xs text-cyan-200">
            {PORTFOLIO_PROJECTS.length} Live Client Websites
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Live Website{" "}
            <span className="text-gradient">Portfolio Showcase</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Explore real websites built for healthcare clinics, dental practices,
            luxury wedding planners, caterers, and fitness brands. Click any card
            for a full interactive Desktop / Mobile / Full-Screen preview.
          </p>
        </div>

        <AgencyPortfolio showHeading={false} />
        <AgencyContact />
      </main>
      <AgencyFooter />
      <FloatingAgencyWhatsApp />
    </>
  );
}
