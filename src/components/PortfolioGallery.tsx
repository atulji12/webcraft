"use client";

import React, { useMemo, useState } from "react";
import {
  LIVE_PORTFOLIO_SITES,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from "@/data/portfolioData";
import { ArrowRightIcon, WhatsAppIcon, buildWhatsAppUrl } from "./Icons";

export default function PortfolioGallery() {
  const [category, setCategory] = useState<PortfolioCategory>("All");
  const [query, setQuery] = useState("");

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
              {/* Sleek Browser Window Preview Header */}
              <div
                className={`relative bg-gradient-to-br ${site.accentGradient} p-5 border-b border-white/10`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                  </div>
                  <span className="truncate rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] text-slate-300">
                    {site.domain}
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium ${site.badgeColor}`}
                    >
                      {site.tag}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-white group-hover:text-amber-200 transition-colors">
                      {site.name}
                    </h3>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-white/30">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Body & Actions */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed text-slate-300">
                  {site.description}
                </p>

                <div className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                  >
                    <span>Visit Live Site</span>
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
    </div>
  );
}
