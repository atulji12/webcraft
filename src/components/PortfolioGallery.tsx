"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LIVE_PORTFOLIO_SITES,
  PORTFOLIO_CATEGORIES,
  type LivePortfolioSite,
  type PortfolioCategory,
} from "@/data/portfolioData";
import { ArrowRightIcon, CloseIcon, WhatsAppIcon, buildWhatsAppUrl } from "./Icons";

function LiveSiteThumbnail({ site }: { site: LivePortfolioSite }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${site.accentGradient}`}
    >
      {/* Fallback / Loading visual */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-500 ${
          loaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium ${site.badgeColor}`}
        >
          {site.tag}
        </span>
        <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white/90">
          {site.name}
        </p>
        <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
          Loading live preview…
        </p>
      </div>

      {/* Live Scaled Desktop Preview */}
      <iframe
        src={site.url}
        title={`Live preview of ${site.name}`}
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

      {/* Subtle hover overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d111a]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

export default function PortfolioGallery() {
  const [category, setCategory] = useState<PortfolioCategory>("All");
  const [query, setQuery] = useState("");
  const [previewSite, setPreviewSite] = useState<LivePortfolioSite | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIVE_PORTFOLIO_SITES.filter((site) => {
      const matchesCategory = category === "All" || site.category === category;
      const matchesQuery =
        !q ||
        site.name.toLowerCase().includes(q) ||
        site.tag.toLowerCase().includes(q) ||
        site.domain.toLowerCase().includes(q) ||
        site.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  useEffect(() => {
    document.body.style.overflow = previewSite ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [previewSite]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter live client websites"
          className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#0d111a] p-1.5"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? LIVE_PORTFOLIO_SITES.length
                : LIVE_PORTFOLIO_SITES.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {cat}{" "}
                <span className={active ? "text-slate-900/75" : "text-slate-500"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clinics, events, brands..."
            aria-label="Search portfolio websites"
            className="w-full rounded-xl border border-white/10 bg-[#0d111a] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0d111a] p-12 text-center">
          <p className="text-base font-medium text-white">No matching websites found.</p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((site, idx) => (
            <article
              key={site.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a] transition-all duration-300 hover:-translate-y-1 ${site.accentBorder}`}
            >
              {/* Browser Chrome Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#131926] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="truncate rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-300">
                  {site.domain}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-white/35">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Clickable Live Website Preview */}
              <button
                type="button"
                onClick={() => {
                  setViewport("desktop");
                  setPreviewSite(site);
                }}
                aria-label={`Open interactive preview of ${site.name}`}
                className="relative block w-full cursor-pointer text-left border-b border-white/10"
              >
                <LiveSiteThumbnail site={site} />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  Interactive Preview
                </span>
              </button>

              {/* Card Body & Actions */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium ${site.badgeColor}`}
                  >
                    {site.tag}
                  </span>
                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-white group-hover:text-amber-200 transition-colors">
                    {site.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {site.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setViewport("desktop");
                      setPreviewSite(site);
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-amber-400/50 hover:bg-white/10"
                  >
                    Preview
                  </button>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                  >
                    <span>Live Site</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi Atul! I saw "${site.name}" (${site.url}) in your WebCraft portfolio and want a similar website for my business.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Request a similar website on WhatsApp"
                    aria-label={`Request a website similar to ${site.name} on WhatsApp`}
                    className="inline-flex items-center justify-center rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-2.5 text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-slate-950"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Full-Screen Interactive Live Preview Modal */}
      {previewSite && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview of ${previewSite.name}`}
          onClick={() => setPreviewSite(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0d111a] shadow-2xl"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#131926] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-[family-name:var(--font-display)] text-base font-bold text-white sm:text-lg">
                  {previewSite.name}
                </p>
                <p className="truncate font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                  {previewSite.domain}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden rounded-lg border border-white/10 bg-black/40 p-1 sm:inline-flex">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                      viewport === "desktop"
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                      viewport === "mobile"
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Mobile
                  </button>
                </div>

                <a
                  href={previewSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                >
                  <span>Open Site</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    `Hi Atul! I previewed "${previewSite.name}" (${previewSite.url}) in your WebCraft portfolio and want a similar website.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order similar website on WhatsApp"
                  className="inline-flex items-center justify-center rounded-lg bg-[#25D366] p-2 text-slate-950 transition hover:brightness-110"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewSite(null)}
                  aria-label="Close live preview"
                  className="cursor-pointer rounded-lg border border-white/15 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Iframe Area */}
            <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#06080d] p-0 sm:p-4">
              <div
                className={`h-full overflow-hidden bg-white shadow-2xl transition-all duration-300 ${
                  viewport === "mobile"
                    ? "w-[390px] max-w-full rounded-2xl border border-white/20"
                    : "w-full rounded-none sm:rounded-xl"
                }`}
              >
                <iframe
                  src={previewSite.url}
                  title={`Interactive preview of ${previewSite.name}`}
                  className="h-full w-full border-0 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
