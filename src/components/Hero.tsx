"use client";

import React from "react";
import {
  WhatsAppIcon,
  ArrowRightIcon,
  SparklesIcon,
  CheckIcon,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from "./Icons";

interface HeroProps {
  onOpenEstimator: () => void;
}

export default function Hero({ onOpenEstimator }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-grid-pattern">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amber-400/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-40 h-[320px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
            </span>
            <span>Available for New Client Websites • Led Directly by Atul</span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Extraordinary Websites Built to Win Clients.{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
              Crafted by WebCraft.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            At <strong className="font-semibold text-white">WebCraft</strong>, founder{" "}
            <strong className="font-semibold text-white">Atul</strong> personally designs,
            codes, and deploys fast, custom business websites, e-commerce stores, and web
            applications—zero bloated templates, zero agency middlemen.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={buildWhatsAppUrl(
                "Hi Atul! I visited WebCraft and want to discuss building a website for my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-[#25D366]/20 transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp Atul ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300 active:translate-y-0"
            >
              <SparklesIcon className="h-4 w-4" />
              <span>Get Instant Estimate</span>
            </button>

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
            >
              <span>View Live Work</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:max-w-lg">
            <div>
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                99/100
              </div>
              <div className="mt-1 text-xs text-slate-400">Lighthouse Speed Target</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-amber-300 sm:text-3xl">
                5–10 Days
              </div>
              <div className="mt-1 text-xs text-slate-400">Typical Business Launch</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-emerald-300 sm:text-3xl">
                100%
              </div>
              <div className="mt-1 text-xs text-slate-400">Custom Hand-Written Code</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-2xl">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0d111a] p-2.5 shadow-2xl shadow-black/60">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900">
                <img
                  src="/images/hero-studio.jpg"
                  alt="WebCraft studio workstation showcasing a modern dark-mode client website"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080d]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="rounded-xl border border-white/15 bg-black/70 px-3.5 py-2 backdrop-blur-md">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-amber-300">
                      Production Architecture
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Next.js • TypeScript • Vercel Edge
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      "Hi Atul! Can we schedule a quick 10-minute chat about my website?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/50 bg-[#0d1f16]/90 px-3.5 py-2 text-xs font-semibold text-[#4ade80] backdrop-blur-md transition hover:bg-[#25D366] hover:text-slate-950"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Direct Chat Active</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#101624]/95 px-4 py-3 shadow-xl backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Direct with Founder</p>
                  <p className="text-[11px] text-slate-400">Zero outsourcing, Atul builds it</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#101624]/95 px-4 py-3 shadow-xl backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">WhatsApp Support</p>
                  <p className="text-[11px] text-slate-400">{WHATSAPP_NUMBER_DISPLAY} • Fast replies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
