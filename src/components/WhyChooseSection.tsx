"use client";

import React from "react";
import {
  CheckCircle2,
  MessageCircle,
  Palette,
  ShieldCheck,
  Smartphone,
  Target,
  Wallet,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/webcraft";
import { Reveal } from "./Reveal";

const ICONS = [Palette, Wallet, Smartphone, Target, MessageCircle, ShieldCheck];

export function WhyChooseSection() {
  return (
    <section className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Why Choose WebCraft?
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Built for Results,{" "}
            <span className="text-gradient">Designed to Impress</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx] || CheckCircle2;
            return (
              <Reveal
                key={item.title}
                delay={(idx % 3) * 0.06}
                className="glass-card rounded-2xl p-6 transition hover:border-cyan-400/40"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-cyan-300 border border-white/10">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
