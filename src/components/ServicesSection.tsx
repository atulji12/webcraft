"use client";

import React from "react";
import { SERVICES } from "@/data/siteData";
import { ArrowRightIcon, CheckIcon, CodeIcon } from "./Icons";

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-400">
            What WebCraft Builds
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every Website Engineered for Speed, Trust &amp; Leads
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Pick a service below to pre-fill your project brief—Atul reviews every requirement personally and responds quickly.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d111a] p-7 transition-all hover:border-amber-400/40 hover:bg-[#111724]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-300 transition group-hover:border-amber-400/40 group-hover:bg-amber-400/10">
                  <CodeIcon className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-slate-300">
                  {service.badge} • {service.timeline}
                </span>
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
              >
                <span>Request {service.title}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
