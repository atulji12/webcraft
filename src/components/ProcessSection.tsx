"use client";

import React from "react";
import { WORK_PROCESS } from "@/data/webcraft";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-purple-300">
            Work Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            How We Launch Your{" "}
            <span className="text-gradient">Digital Presence</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.08}
              className="glass-card relative rounded-3xl p-6 sm:p-7"
            >
              <span className="font-display text-3xl font-bold text-gradient">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
