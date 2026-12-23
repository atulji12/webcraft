"use client";

import React, { useState } from "react";
import {
  BrandLogo,
  WhatsAppIcon,
  MenuIcon,
  CloseIcon,
  ArrowRightIcon,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from "./Icons";

interface NavbarProps {
  onOpenEstimator: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Atul", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenEstimator }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label="WebCraft Home"
          className="rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400/60"
        >
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2 text-sm font-semibold text-[#4ade80] transition-all hover:border-[#25D366] hover:bg-[#25D366]/20 hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>{WHATSAPP_NUMBER_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={onOpenEstimator}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-all hover:bg-amber-300 active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 transition hover:bg-white/5 md:hidden"
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0a0e17] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Atul ({WHATSAPP_NUMBER_DISPLAY})</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEstimator();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
              >
                <span>Start a Project</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
