import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { AGENCY_SERVICES, WEBCRAFT, buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { AgencyLogo } from "./AgencyLogo";
import { FacebookSvg, InstagramSvg, WhatsAppSvg } from "./AgencyWhatsApp";

export function AgencyFooter() {
  return (
    <footer className="overflow-x-clip border-t border-white/10 bg-[#04060b] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <AgencyLogo />
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              {WEBCRAFT.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildAgencyWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp WebCraft by Atul"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#25D366] hover:border-[#25D366]"
              >
                <WhatsAppSvg className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-white"
              >
                <InstagramSvg className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-white"
              >
                <FacebookSvg className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/#about" className="hover:text-white">About Atul</Link></li>
              <li><Link href="/#services" className="hover:text-white">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
              <li><Link href="/#marketing" className="hover:text-white">Marketing</Link></li>
              <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {AGENCY_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Direct Contact
            </h3>
            <a
              href={WEBCRAFT.phoneHref}
              className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-cyan-300"
            >
              <Phone className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>{WEBCRAFT.phoneDisplay}</span>
            </a>
            <a
              href={WEBCRAFT.emailHref}
              className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-cyan-300"
            >
              <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
              <span className="break-all">{WEBCRAFT.email}</span>
            </a>
            <a
              href={buildAgencyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#05070e] transition hover:brightness-110"
            >
              <WhatsAppSvg className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {WEBCRAFT.name}. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
            Websites · Ads · Social · SEO
          </p>
        </div>
      </div>
    </footer>
  );
}
