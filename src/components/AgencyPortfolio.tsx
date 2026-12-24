"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import {
  PORTFOLIO_FILTER_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioFilterCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { WhatsAppSvg } from "./AgencyWhatsApp";

function ProjectPreviewFrame({ project }: { project: PortfolioProject }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${project.accentGradient}`}
    >
      {/* Fallback thumbnail + loading state */}
      <img
        src={project.previewImage}
        alt={`${project.name} preview thumbnail`}
        className={`absolute inset-0 h-full w-full object-cover opacity-35 transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-35"
        }`}
      />

      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060914]/55 p-4 text-center backdrop-blur-[2px]">
          <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-300">
            Loading live preview…
          </p>
        </div>
      )}

      {/* Embedded Live Scaled Website Preview */}
      <iframe
        src={project.url}
        title={`Live preview of ${project.name}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        sandbox="allow-scripts allow-same-origin"
        tabIndex={-1}
        aria-hidden="true"
        style={{
          width: "1280px",
          height: "800px",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className={`pointer-events-none absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070e]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

export function AgencyPortfolio({
  showHeading = true,
  heading = "Featured Live Portfolio",
}: {
  showHeading?: boolean;
  heading?: string;
}) {
  const [filter, setFilter] = useState<PortfolioFilterCategory>("All Projects");
  const [active, setActive] = useState<PortfolioProject | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [fullScreen, setFullScreen] = useState(false);

  const visible = useMemo(() => {
    if (filter === "All Projects") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="portfolio" className="relative overflow-x-clip py-20 sm:py-28">
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-[260px] w-[260px] rounded-full bg-blue-600/15 blur-[110px] sm:h-[420px] sm:w-[420px] sm:blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {showHeading && (
          <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
                Main Attraction · {PORTFOLIO_PROJECTS.length} Live Websites
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]">
                {heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Browse real live websites inside interactive browser mockups. Click
                any project to preview Desktop or Mobile, or open the live site.
              </p>
            </div>
          </Reveal>
        )}

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PORTFOLIO_FILTER_CATEGORIES.map((category) => {
            const isSelected = filter === category;
            const count =
              category === "All Projects"
                ? PORTFOLIO_PROJECTS.length
                : PORTFOLIO_PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 text-[#05070e] shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {category} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center">
            <p className="text-base font-medium text-white">
              No projects in &ldquo;{filter}&rdquo; yet.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Add new entries anytime inside <code className="text-cyan-300">src/data/portfolio.ts</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, idx) => (
              <Reveal
                key={project.id}
                delay={(idx % 3) * 0.05}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/45"
              >
                {/* Browser Frame Header */}
                <div className="flex min-w-0 items-center justify-between gap-2 border-b border-white/10 bg-[#0b1020]/90 px-4 py-2.5">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="min-w-0 truncate rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {project.domain}
                  </span>
                  {project.featured && (
                    <span className="shrink-0 rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-cyan-300">
                      Featured
                    </span>
                  )}
                </div>

                {/* Live Preview Frame */}
                <button
                  type="button"
                  onClick={() => {
                    setViewport("desktop");
                    setFullScreen(false);
                    setActive(project);
                  }}
                  aria-label={`Preview ${project.name}`}
                  className="relative block w-full cursor-pointer border-b border-white/10 text-left"
                >
                  <ProjectPreviewFrame project={project} />
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-cyan-400/40 bg-[#05070e]/85 px-3 py-1 text-[11px] font-semibold text-cyan-200 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    Click to Preview
                  </span>
                </button>

                {/* Info */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${project.badgeClass}`}
                    >
                      {project.category}
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setViewport("desktop");
                        setFullScreen(false);
                        setActive(project);
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/10"
                    >
                      Preview
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-3 py-2.5 text-xs font-bold text-[#05070e] transition hover:brightness-110"
                    >
                      <span>Open Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={buildAgencyWhatsAppUrl(
                        `Hello Atul! I saw "${project.name}" (${project.url}) in your WebCraft portfolio and want a similar website.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about a website like ${project.name}`}
                      className="inline-flex items-center justify-center rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-2.5 text-[#25D366] transition hover:bg-[#25D366] hover:text-[#05070e]"
                    >
                      <WhatsAppSvg className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Large Interactive Preview Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Interactive preview of ${active.name}`}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md ${
              fullScreen ? "p-0" : "p-3 sm:p-6"
            }`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`flex flex-col overflow-hidden border border-white/15 bg-[#080d1a] shadow-2xl ${
                fullScreen
                  ? "h-screen w-screen rounded-none"
                  : "h-[90vh] w-full max-w-6xl rounded-2xl"
              }`}
            >
              {/* Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0d1426] px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-white sm:text-lg">
                    {active.name}
                  </p>
                  <p className="truncate font-mono text-[11px] text-cyan-300/80">
                    {active.domain}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden rounded-lg border border-white/10 bg-black/40 p-1 sm:inline-flex">
                    <button
                      type="button"
                      onClick={() => setViewport("desktop")}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        viewport === "desktop"
                          ? "bg-cyan-400 text-[#05070e]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport("mobile")}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        viewport === "mobile"
                          ? "bg-cyan-400 text-[#05070e]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>Mobile</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFullScreen((f) => !f)}
                    aria-label={fullScreen ? "Exit full screen" : "Enter full screen"}
                    className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    {fullScreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>

                  <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-3.5 py-2 text-xs font-bold text-[#05070e]"
                  >
                    <span>Open Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Close preview"
                    className="cursor-pointer rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Iframe Canvas */}
              <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#05070e] p-0 sm:p-4">
                <div
                  className={`h-full overflow-hidden bg-white shadow-2xl transition-all duration-300 ${
                    viewport === "mobile"
                      ? "w-[390px] max-w-full rounded-2xl border border-white/20"
                      : "w-full rounded-none sm:rounded-xl"
                  }`}
                >
                  <iframe
                    src={active.url}
                    title={`Full interactive preview of ${active.name}`}
                    className="h-full w-full border-0 bg-white"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
