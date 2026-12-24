"use client";

import React from "react";
import { BarChart3, MapPin, Megaphone, Search, Star } from "lucide-react";
import { buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { InstagramSvg, WhatsAppSvg } from "./AgencyWhatsApp";

export function MarketingShowcase() {
  return (
    <section id="marketing" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-purple-300">
            Digital Marketing Showcase
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]">
            Campaigns Built to{" "}
            <span className="text-gradient">Drive Real Visibility</span>
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-slate-400">
            Illustrative campaign dashboard mockups
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Google Ads Mockup */}
          <Reveal className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/20 text-cyan-300 border border-blue-400/30">
                  <Search className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Google Ads Campaign Management
                  </h3>
                  <p className="text-xs text-slate-400">Search · Display · Lead Generation</p>
                </div>
              </div>
              <BarChart3 className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#070c19] p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Sponsored · Google Search Ad Preview</span>
                <span className="text-emerald-300">Active Strategy</span>
              </div>
              <p className="mt-3 text-base font-semibold text-blue-400">
                Your Business Name — Trusted Local Services
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                High-intent keyword targeting, compelling ad copy, and landing pages
                structured to convert local searches into phone calls &amp; WhatsApp leads.
              </p>
              <div className="mt-4 flex h-14 items-end gap-2">
                {[30, 46, 55, 70, 62, 86, 78, 95].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-blue-600/80 to-cyan-300"
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Meta Ads Mockup */}
          <Reveal delay={0.08} className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-400/30">
                  <Megaphone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Facebook &amp; Instagram Ads
                  </h3>
                  <p className="text-xs text-slate-400">Lead Funnels · Awareness · Retargeting</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-900/35 to-[#070c19] p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-purple-300">
                  Audience Targeting
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Local Reach &amp; Interests
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Reach customers actively browsing in your city and niche.
                </p>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-900/30 to-[#070c19] p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  Retargeting Funnel
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Direct WhatsApp Leads
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Re-engage warm visitors with crisp creative offers.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Instagram Management */}
          <Reveal delay={0.12} className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-purple-500/25 text-fuchsia-300 border border-fuchsia-400/30">
                <InstagramSvg className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Instagram Account Management
                </h3>
                <p className="text-xs text-slate-400">Reels · Posts · Captions · Hashtags</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Reels", bg: "from-fuchsia-600/30 to-purple-900/60" },
                { label: "Carousels", bg: "from-blue-600/30 to-indigo-900/60" },
                { label: "Brand Grid", bg: "from-cyan-600/30 to-blue-900/60" },
              ].map((card) => (
                <div
                  key={card.label}
                  className={`flex aspect-square items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${card.bg} text-center p-2`}
                >
                  <span className="font-display text-xs font-bold text-white sm:text-sm">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Google Business Profile */}
          <Reveal delay={0.16} className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Google Business Profile Optimization
                </h3>
                <p className="text-xs text-slate-400">Google Maps · Verification · Local SEO</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-[#070c19] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-base font-bold text-white">
                  Your Local Business Listing
                </p>
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Complete setup, category optimization, photo curation, and local SEO
                signals so nearby customers find and call your business first.
              </p>
              <div className="mt-4">
                <a
                  href={buildAgencyWhatsAppUrl(
                    "Hello Atul! I want help optimizing my Google Business Profile & running ads."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-white"
                >
                  <WhatsAppSvg className="h-4 w-4 text-[#25D366]" />
                  <span>Discuss Marketing Strategy →</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
