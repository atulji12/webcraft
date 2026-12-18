"use client";

import React, { useState } from "react";
import { FAQS, TESTIMONIALS } from "@/data/siteData";

export default function TestimonialsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Testimonials */}
      <div>
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-emerald-400">
          Client Outcomes
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Trusted by Business Owners &amp; Founders
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d111a] p-6"
            >
              <p className="text-sm leading-relaxed text-slate-200">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <div className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                  {item.author}
                </div>
                <div className="text-xs text-slate-400">{item.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-400">
            Questions Answered
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            Frequently Asked Questions
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Have a custom requirement? Tap the WhatsApp icon anytime and ask Atul directly.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-[family-name:var(--font-display)] text-base font-semibold text-white transition hover:bg-white/[0.03]"
                >
                  <span>{faq.q}</span>
                  <span className="font-[family-name:var(--font-mono)] text-lg text-amber-400">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-slate-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
