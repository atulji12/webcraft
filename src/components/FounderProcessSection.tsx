"use client";

import React, { useState } from "react";
import { PROCESS_STEPS } from "@/data/siteData";
import {
  CheckIcon,
  CopyIcon,
  PhoneIcon,
  WhatsAppIcon,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  buildWhatsAppUrl,
} from "./Icons";

export default function FounderProcessSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="border-y border-white/10 bg-[#090d16]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Founder Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0d111a] p-4 shadow-2xl">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-900">
                <img
                  src="/images/founder-atul.jpg"
                  alt="Atul, Founder and Lead Web Developer at WebCraft"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080d] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-black/75 p-4 backdrop-blur-md">
                  <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    Atul
                  </p>
                  <p className="text-xs text-amber-300">
                    Founder &amp; Lead Web Developer, WebCraft
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        "Hi Atul! I saw your WebCraft profile and want to talk about a new website."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+${WHATSAPP_NUMBER_E164}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      <PhoneIcon className="h-3.5 w-3.5" />
                      <span>Call {WHATSAPP_NUMBER_DISPLAY}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                    >
                      {copied ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Process & Story */}
          <div className="lg:col-span-7">
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-400">
              Meet Atul &amp; How We Ship
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Direct Founder Execution. From Idea to Live Domain.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              When you partner with WebCraft, you do not get handed off to junior freelancers.
              Atul architects your layout, writes production-grade Next.js code, tests every
              button on mobile and desktop, and stays reachable directly on WhatsApp at{" "}
              <strong className="font-semibold text-white">{WHATSAPP_NUMBER_DISPLAY}</strong>.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-[#0d111a] p-5 transition hover:border-amber-400/35"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-amber-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
