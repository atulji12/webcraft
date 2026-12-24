"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { AGENCY_SERVICES, WEBCRAFT, buildAgencyWhatsAppUrl } from "@/data/webcraft";
import { Reveal } from "./Reveal";
import { WhatsAppSvg } from "./AgencyWhatsApp";

export function AgencyContact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [service, setService] = useState(AGENCY_SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone number.");
      return;
    }

    const lines = [
      `Hello ${WEBCRAFT.founder}! I visited ${WEBCRAFT.name} and would like a free consultation:`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      business.trim() ? `• Business Name: ${business.trim()}` : null,
      `• Service Required: ${service}`,
      message.trim() ? `• Message: ${message.trim()}` : null,
    ].filter((l): l is string => l !== null);

    const url = buildAgencyWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative overflow-x-clip py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[280px] bg-gradient-to-t from-blue-600/15 via-purple-600/10 to-transparent blur-[90px] sm:h-[380px] sm:blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Contact &amp; Lead Generation
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[46px]">
            Ready to Grow Your Business{" "}
            <span className="text-gradient">Online?</span>
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            Tell Atul about your business, website idea, or marketing goal. Get a
            clear plan directly on WhatsApp — zero obligation.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <a
              href={buildAgencyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#05070e] transition hover:brightness-110"
            >
              <WhatsAppSvg className="h-4 w-4" />
              <span>WhatsApp Now</span>
            </a>
            <a
              href={WEBCRAFT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/50"
            >
              <Phone className="h-4 w-4 text-cyan-300" />
              <span>Call Now · {WEBCRAFT.phoneDisplay}</span>
            </a>
            <a
              href={WEBCRAFT.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/50"
            >
              <Mail className="h-4 w-4 text-cyan-300 shrink-0" />
              <span className="truncate">{WEBCRAFT.email}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card space-y-5 rounded-3xl p-6 sm:p-9"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="wc-name" className="mb-2 block text-xs font-semibold text-slate-200">
                  Name *
                </label>
                <input
                  id="wc-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/15 bg-[#070b15] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wc-phone" className="mb-2 block text-xs font-semibold text-slate-200">
                  Phone Number *
                </label>
                <input
                  id="wc-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/15 bg-[#070b15] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="wc-business" className="mb-2 block text-xs font-semibold text-slate-200">
                  Business Name
                </label>
                <input
                  id="wc-business"
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Clinic, studio, or company name"
                  className="w-full rounded-xl border border-white/15 bg-[#070b15] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wc-service" className="mb-2 block text-xs font-semibold text-slate-200">
                  Service Required
                </label>
                <select
                  id="wc-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#070b15] px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  {AGENCY_SERVICES.map((s) => (
                    <option key={s.id} value={s.title} className="bg-[#070b15] text-white">
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="wc-message" className="mb-2 block text-xs font-semibold text-slate-200">
                Message
              </label>
              <textarea
                id="wc-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your website or marketing goals..."
                className="w-full resize-none rounded-xl border border-white/15 bg-[#070b15] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-200"
              >
                {error}
              </p>
            )}

            {submittedUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>WhatsApp message ready to send!</span>
                </span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold underline underline-offset-4"
                >
                  Open WhatsApp
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-7 py-4 text-sm font-bold text-[#05070e] shadow-[0_0_28px_rgba(56,189,248,0.3)] transition hover:brightness-110"
            >
              Get Free Consultation
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
