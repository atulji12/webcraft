"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { EDITABLE_TESTIMONIALS } from "@/data/webcraft";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const current = EDITABLE_TESTIMONIALS[idx];

  return (
    <section className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Testimonials · Editable Placeholder
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Client Feedback Carousel
          </h2>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-400">
            Ready for verified client reviews — edit inside{" "}
            <code className="text-cyan-300">src/data/webcraft.ts</code>
          </p>
        </Reveal>

        <div className="glass-card mt-10 rounded-3xl p-8 sm:p-12">
          <Quote className="mx-auto h-9 w-9 text-cyan-300/60" aria-hidden="true" />

          <div className="mt-6 min-h-[120px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl"
              >
                <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p className="mt-6 font-display text-base font-bold text-white">
                  {current.client}
                </p>
                <p className="mt-0.5 text-xs text-cyan-300">{current.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setIdx(
                  (i) => (i - 1 + EDITABLE_TESTIMONIALS.length) % EDITABLE_TESTIMONIALS.length
                )
              }
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % EDITABLE_TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
