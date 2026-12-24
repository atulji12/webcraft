"use client";

import React from "react";
import {
  Check,
  Code2,
  MapPin,
  Megaphone,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AGENCY_SERVICES, buildAgencyWhatsAppUrl, type AgencyService } from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { InstagramSvg, WhatsAppSvg } from "./AgencyWhatsApp";

const ICON_MAP: Record<AgencyService["iconKey"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  search: Search,
  megaphone: Megaphone,
  instagram: InstagramSvg,
  mapPin: MapPin,
  trendingUp: TrendingUp,
  sparkles: Sparkles,
};

export function AgencyServices() {
  return (
    <section id="services" className="relative overflow-x-clip py-20 sm:py-28">
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[260px] w-[260px] rounded-full bg-purple-600/15 blur-[110px] sm:h-[420px] sm:w-[420px] sm:blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            My Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]">
            Full-Stack Digital{" "}
            <span className="text-gradient">Solutions</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every service is engineered to attract attention, build instant trust,
            and generate real enquiries for your business.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AGENCY_SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconKey];
            const isLastWide = idx === AGENCY_SERVICES.length - 1;

            return (
              <Reveal
                key={service.id}
                delay={(idx % 3) * 0.06}
                className={`glass-card group flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${
                  isLastWide ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${service.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.shortDesc}
                  </p>

                  <ul
                    className={`mt-5 gap-2.5 text-sm text-slate-300 ${
                      isLastWide
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
                        : "space-y-2.5"
                    }`}
                  >
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-cyan-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <a
                    href={buildAgencyWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2.5 text-xs font-bold text-[#4ade80] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#05070e] ${
                      isLastWide ? "w-full sm:w-auto" : "w-full"
                    }`}
                  >
                    <WhatsAppSvg className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
