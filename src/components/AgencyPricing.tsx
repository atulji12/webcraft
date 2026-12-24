"use client";

import React from "react";
import { ArrowRight, Check, Sparkles, Tag } from "lucide-react";
import {
  PRICING_CAMPAIGN,
  WEBSITE_PACKAGES,
  buildAgencyWhatsAppUrl,
} from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { WhatsAppSvg } from "./AgencyWhatsApp";

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function AgencyPricing() {
  return (
    <section id="pricing" className="relative overflow-x-clip py-20 sm:py-28">
      {/* Subtle theme-matched ambient glow */}
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-[260px] w-[260px] rounded-full bg-cyan-500/12 blur-[110px] sm:h-[380px] sm:w-[380px] sm:blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-1/4 h-[240px] w-[240px] rounded-full bg-purple-600/12 blur-[110px] sm:h-[360px] sm:w-[360px] sm:blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Promotional Campaign Header */}
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>{PRICING_CAMPAIGN.offerBadge}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-purple-200">
              <Tag className="h-3 w-3 text-purple-300" />
              <span>{PRICING_CAMPAIGN.limitedLabel}</span>
            </span>
          </div>

          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]">
            {PRICING_CAMPAIGN.headingPrefix}{" "}
            <span className="text-gradient">
              {PRICING_CAMPAIGN.headingHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PRICING_CAMPAIGN.subtitle}
          </p>
        </Reveal>

        {/* Three Pricing Package Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {WEBSITE_PACKAGES.map((pkg, idx) => {
            const savings = pkg.regularPrice - pkg.offerPrice;
            const isRecommended = Boolean(pkg.recommended);

            return (
              <Reveal
                key={pkg.id}
                delay={idx * 0.08}
                className="flex h-full"
              >
                <div
                  className={`glass-card group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                    isRecommended
                      ? "border-cyan-400/50 shadow-[0_0_48px_rgba(34,211,238,0.14)] hover:border-cyan-300/70 lg:-translate-y-2 lg:hover:-translate-y-3"
                      : "hover:border-cyan-400/40"
                  }`}
                >
                  {/* Subtle top accent line for the recommended plan */}
                  {isRecommended && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
                      aria-hidden="true"
                    />
                  )}

                  <div>
                    {/* Package Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                          Package 0{idx + 1}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                          {pkg.name}
                        </h3>
                      </div>

                      {pkg.badge && (
                        <span className="shrink-0 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#05070e] shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {pkg.tagline}
                    </p>

                    {/* New Year Offer Pricing Block */}
                    <div className="mt-6 rounded-2xl border border-white/10 bg-[#070b15]/80 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-slate-400 line-through decoration-slate-400/80 decoration-1">
                          {formatINR(pkg.regularPrice)}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                          You Save {formatINR(savings)}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline gap-2">
                        <span
                          className={`font-display text-4xl font-bold tracking-tight sm:text-[42px] ${
                            isRecommended ? "text-gradient" : "text-white"
                          }`}
                        >
                          {formatINR(pkg.offerPrice)}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-300/90">
                          Offer Price
                        </span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="mt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                        What&apos;s Included
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isRecommended ? "text-cyan-300" : "text-cyan-300/90"
                              }`}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Package CTA */}
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <a
                      href={buildAgencyWhatsAppUrl(pkg.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${
                        isRecommended
                          ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 text-[#05070e] shadow-[0_0_24px_rgba(56,189,248,0.35)] hover:brightness-110"
                          : "border border-[#25D366]/40 bg-[#25D366]/10 text-[#4ade80] hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#05070e]"
                      }`}
                    >
                      <WhatsAppSvg className="h-4 w-4 shrink-0" />
                      <span>{pkg.ctaLabel}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Custom Requirements Option & Important Pricing Note */}
        <Reveal delay={0.2} className="mt-10 space-y-5">
          <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Need something tailored to your business?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Share your goals and custom features directly with Atul on WhatsApp.
              </p>
            </div>
            <a
              href={buildAgencyWhatsAppUrl(PRICING_CAMPAIGN.customCtaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-center text-xs font-bold text-white transition hover:border-cyan-400/50 hover:bg-white/10 sm:w-auto"
            >
              <WhatsAppSvg className="h-4 w-4 text-[#25D366]" />
              <span>{PRICING_CAMPAIGN.customCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 text-cyan-300" />
            </a>
          </div>

          <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-slate-400 sm:text-[13px]">
            {PRICING_CAMPAIGN.customNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
