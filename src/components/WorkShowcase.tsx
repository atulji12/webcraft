"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, ProjectItem } from "@/data/siteData";
import PortfolioGallery from "./PortfolioGallery";
import { ArrowRightIcon, CloseIcon, WhatsAppIcon, buildWhatsAppUrl } from "./Icons";

const CATEGORIES = ["All", "Business", "E-Commerce", "SaaS & Apps"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function WorkShowcase() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="border-y border-white/10 bg-[#090d16]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-emerald-400">
              Selected Builds
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Crafted Flagship Websites &amp; Web Apps
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#0d111a] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-amber-400 text-slate-950 shadow"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a] transition-all hover:-translate-y-1 hover:border-amber-400/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-amber-300 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-slate-400">{project.client}</p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-emerald-400">
                    {project.metrics[0]?.value}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Live Client Portfolio (12 Deployed Websites) */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-400">
                12 Live Launches
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                Live Client Websites Portfolio
              </h3>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Explore real deployed websites across dental clinics, hospitals,
                luxury weddings, catering, and fitness studios.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-5 py-2.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
            >
              <span>Shareable Portfolio Page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <PortfolioGallery />
        </div>
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0d111a] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-amber-400">
                  {activeProject.category} • {activeProject.client}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="cursor-pointer rounded-xl border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {activeProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/10 bg-[#131926] p-3.5 text-center"
                >
                  <div className="font-[family-name:var(--font-display)] text-lg font-bold text-emerald-300 sm:text-xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-semibold text-white">The Challenge</h4>
                <p className="mt-1">{activeProject.challenge}</p>
              </div>
              <div>
                <h4 className="font-semibold text-white">WebCraft Solution</h4>
                <p className="mt-1">{activeProject.solution}</p>
              </div>
              <div>
                <h4 className="font-semibold text-white">Client Result</h4>
                <p className="mt-1 text-emerald-300">{activeProject.impact}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <a
                href={buildWhatsAppUrl(
                  `Hi Atul! I liked the "${activeProject.title}" case study on WebCraft and want to build something similar for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Build Similar on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="cursor-pointer rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
