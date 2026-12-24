"use client";

import React from "react";
import { EDITABLE_STATS, buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { WhatsAppSvg } from "./AgencyWhatsApp";

export function AgencyAbout() {
  return (
    <section id="about" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/30 via-cyan-400/20 to-purple-500/30 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0a1020]">
              <img
                src="/images/founder-atul.jpg"
                alt="Atul — Founder of WebCraft"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070e] via-[#05070e]/75 to-transparent p-5">
                <p className="font-display text-xl font-bold text-white">Atul</p>
                <p className="text-xs font-medium text-cyan-300">
                  Founder · Web Developer &amp; Digital Marketer
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Your Direct Partner for{" "}
            <span className="text-gradient">Digital Growth</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            I&apos;m Atul, a freelance web developer and digital marketing
            professional helping businesses build a commanding online presence
            through modern websites, paid advertising (Google Ads &amp; Meta Ads),
            Instagram &amp; social media management, SEO, and Google Business Profile
            optimization.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            At WebCraft by Atul, you get agency-level creativity combined with
            fast, direct 1-on-1 communication on WhatsApp — zero middlemen and
            zero generic templates.
          </p>

          {/* Editable Statistics */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {EDITABLE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-4 text-center"
              >
                <div className="font-display text-2xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-white">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">{stat.note}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={buildAgencyWhatsAppUrl(
                "Hi Atul! I'd love to discuss my website and digital marketing goals with you."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#05070e] transition hover:brightness-110"
            >
              <WhatsAppSvg className="h-4 w-4" />
              <span>Talk Directly With Atul</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
