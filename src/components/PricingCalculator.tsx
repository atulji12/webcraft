"use client";

import React, { useState } from "react";
import { PRICING_TIERS, SCOPE_ADDONS } from "@/data/siteData";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon, buildWhatsAppUrl } from "./Icons";

interface PricingCalculatorProps {
  onApplyEstimateToForm: (summary: string) => void;
}

export default function PricingCalculator({
  onApplyEstimateToForm,
}: PricingCalculatorProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedTierId, setSelectedTierId] = useState<string>("growth");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["booking"]);

  const selectedTier =
    PRICING_TIERS.find((t) => t.id === selectedTierId) || PRICING_TIERS[1];

  const activeAddons = SCOPE_ADDONS.filter((a) => selectedAddons.includes(a.id));

  const totalInr =
    selectedTier.priceInr +
    activeAddons.reduce((acc, item) => acc + item.priceInr, 0);
  const totalUsd =
    selectedTier.priceUsd +
    activeAddons.reduce((acc, item) => acc + item.priceUsd, 0);
  const totalDays =
    selectedTier.days +
    activeAddons.reduce((acc, item) => acc + item.extraDays, 0);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formattedTotal =
    currency === "INR"
      ? `₹${totalInr.toLocaleString("en-IN")}`
      : `$${totalUsd.toLocaleString("en-US")}`;

  const estimateSummary = `Package: ${selectedTier.name} | Add-ons: ${
    activeAddons.length > 0
      ? activeAddons.map((a) => a.label).join(", ")
      : "None"
  } | Est. Budget: ${formattedTotal} | Timeline: ~${totalDays} days`;

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-amber-400">
            Transparent Packages &amp; Estimator
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clear Pricing. Custom Scope in Seconds.
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-white/10 bg-[#0d111a] p-1">
          <button
            type="button"
            onClick={() => setCurrency("INR")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              currency === "INR"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            INR (₹)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              currency === "USD"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const isSelected = tier.id === selectedTierId;
          const displayPrice =
            currency === "INR"
              ? `₹${tier.priceInr.toLocaleString("en-IN")}`
              : `$${tier.priceUsd.toLocaleString("en-US")}`;

          return (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all ${
                isSelected
                  ? "border-amber-400 bg-[#131a27] shadow-xl shadow-amber-400/10"
                  : "border-white/10 bg-[#0d111a] hover:border-white/25"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-amber-400 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-slate-950">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{tier.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-white">
                    {displayPrice}
                  </span>
                  <span className="text-xs text-slate-400">
                    • ~{tier.days} days delivery
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTierId(tier.id)}
                className={`mt-8 w-full cursor-pointer rounded-xl px-4 py-3 text-sm font-bold transition ${
                  isSelected
                    ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {isSelected ? "Selected in Estimator" : `Select ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Scope Estimator Bar */}
      <div className="mt-10 rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e1420] to-[#0a0e16] p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              Customize Your Scope ({selectedTier.name})
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Toggle optional features to calculate your live estimate and send it straight to Atul.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SCOPE_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                const addonPrice =
                  currency === "INR"
                    ? `+₹${addon.priceInr.toLocaleString("en-IN")}`
                    : `+$${addon.priceUsd}`;
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                      checked
                        ? "border-emerald-400/60 bg-emerald-500/10 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                    }`}
                  >
                    <span className="font-medium">{addon.label}</span>
                    <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs text-amber-300">
                      {addonPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#070a10] p-6 lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-400">
              Estimated Project Total
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                {formattedTotal}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-emerald-300">
                ~{totalDays} days launch
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hi Atul! Here is my WebCraft project estimate:\n${estimateSummary}\n\nLet's discuss getting started.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:brightness-110"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Send Estimate to Atul on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onApplyEstimateToForm(estimateSummary)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>Pre-fill Contact Form Below</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
