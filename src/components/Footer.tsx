"use client";

import React, { useState } from "react";
import {
  BrandLogo,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  buildWhatsAppUrl,
} from "./Icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-white/10 bg-[#05070b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            WebCraft is a founder-led web development studio by Atul—building fast,
            custom-coded websites and web applications for ambitious businesses.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2 text-xs font-semibold text-[#4ade80] transition hover:bg-[#25D366] hover:text-slate-950"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER_E164}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>Call Direct</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li>
              <a href="#services" className="transition hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#work" className="transition hover:text-white">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#pricing" className="transition hover:text-white">
                Pricing &amp; Estimator
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-white">
                About Atul
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-white">
                Start a Project
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
            Launch Tips &amp; Availability Updates
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Get occasional notes on conversion design and WebCraft open build slots.
          </p>
          {subscribed ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300">
              <CheckIcon className="h-4 w-4" />
              <span>Subscribed! We&apos;ll keep you posted.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Email address for updates"
                className="w-full rounded-xl border border-white/15 bg-[#0d111a] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} WebCraft by Atul. Custom-coded websites deployed on Vercel.
      </div>
    </footer>
  );
}
