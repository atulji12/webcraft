"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Globe, Sparkles, TrendingUp } from "lucide-react";
import { buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { InstagramSvg, WhatsAppSvg } from "./AgencyWhatsApp";

export function AgencyHero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-[#05070e] pt-28 pb-20 sm:pt-36">
      {/* Ambient Glowing Orbs & Grid */}
      <div className="pointer-events-none absolute inset-0 bg-agency-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 -left-20 h-[280px] w-[280px] rounded-full bg-blue-600/25 blur-[110px] sm:-top-24 sm:-left-24 sm:h-[460px] sm:w-[460px] sm:blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 right-0 h-[260px] w-[260px] rounded-full bg-purple-600/25 blur-[110px] sm:h-[440px] sm:w-[440px] sm:blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-[220px] w-[220px] rounded-full bg-cyan-500/20 blur-[100px] sm:left-1/3 sm:h-[340px] sm:w-[340px] sm:blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-cyan-200 sm:px-4 sm:text-[11px] sm:tracking-[0.16em]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span>WebCraft by Atul · Digital Growth Agency</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[62px]">
            Build Your Brand.{" "}
            <span className="block text-gradient">Grow Your Business.</span>
            <span className="block">Go Digital.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            From powerful websites to performance marketing, we help businesses
            establish their online presence and generate more opportunities.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-7 py-4 text-sm font-bold text-[#05070e] shadow-[0_0_32px_rgba(56,189,248,0.35)] transition hover:brightness-110"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={buildAgencyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              <WhatsAppSvg className="h-4 w-4 text-[#25D366]" />
              <span>Get Free Consultation</span>
            </a>
          </div>
        </motion.div>

        {/* Right Animated Creative Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Main Website Interface Card */}
            <div className="glass-card rounded-3xl p-4 shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-cyan-200 sm:px-3">
                  <Globe className="h-3 w-3 shrink-0" />
                  <span className="truncate">webcraft-fawn-eta.vercel.app</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-600/25 via-indigo-900/40 to-purple-900/40 p-5 sm:col-span-7">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                    Next.js Flagship
                  </span>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    12+ Live Launches
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Dental, Events, Hospitals &amp; Fitness brands.
                  </p>
                  <div className="mt-4 flex gap-1.5">
                    <span className="h-1.5 w-10 rounded-full bg-cyan-400" />
                    <span className="h-1.5 w-6 rounded-full bg-purple-400/70" />
                    <span className="h-1.5 w-4 rounded-full bg-blue-400/50" />
                  </div>
                </div>

                {/* Ads Dashboard Mini Panel */}
                <div className="rounded-2xl border border-cyan-400/20 bg-[#0b1222]/90 p-4 sm:col-span-5">
                  <div className="flex items-center justify-between">
                    <BarChart3 className="h-4 w-4 text-cyan-300" />
                    <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                      Sample UI
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-slate-300">
                    Google &amp; Meta Ads
                  </p>
                  <div className="mt-3 flex h-16 items-end gap-1.5">
                    {[38, 62, 48, 76, 65, 92].map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.7, delay: 0.35 + i * 0.08 }}
                        style={{ height: `${h}%`, transformOrigin: "bottom" }}
                        className="flex-1 rounded-t bg-gradient-to-t from-blue-600 via-cyan-400 to-purple-400"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Lower Social & SEO Strip */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-purple-400/20 bg-purple-500/10 p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white">
                    <InstagramSvg className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Social Media</p>
                    <p className="text-[10px] text-slate-300">Reels, Posts &amp; Growth</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-[#05070e]">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">SEO &amp; GBP</p>
                    <p className="text-[10px] text-slate-300">Maps &amp; Local Search</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
