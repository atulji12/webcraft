"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { WEBCRAFT, buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { AgencyLogo } from "./AgencyLogo";
import { WhatsAppSvg } from "./AgencyWhatsApp";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Marketing", href: "/#marketing" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export function AgencyNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#05070e]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-transparent py-3.5 sm:py-4"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center justify-between gap-3 px-4 sm:px-8">
          <Link href="/" aria-label="WebCraft by Atul Home" className="shrink-0">
            <AgencyLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex shrink-0 items-center gap-3">
            <a
              href={WEBCRAFT.phoneHref}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
            >
              {WEBCRAFT.phoneDisplay}
            </a>
            <a
              href={buildAgencyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-5 py-2 text-xs font-bold text-[#05070e] shadow-[0_0_24px_rgba(56,189,248,0.35)] transition hover:brightness-110"
            >
              <WhatsAppSvg className="h-4 w-4" />
              <span>Free Consultation</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs lg:hidden"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 flex w-[84%] max-w-sm flex-col justify-between border-l border-white/10 bg-[#080c18] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <AgencyLogo />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-4">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-2xl font-medium text-white hover:text-cyan-300"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <a
                href={buildAgencyWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#05070e]"
              >
                <WhatsAppSvg className="h-5 w-5" />
                <span>WhatsApp ({WEBCRAFT.phoneDisplay})</span>
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
