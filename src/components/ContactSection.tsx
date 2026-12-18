"use client";

import React, { useEffect, useState } from "react";
import {
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  buildWhatsAppUrl,
} from "./Icons";

interface ContactSectionProps {
  prefilledProjectType: string;
  prefilledNotes: string;
}

export default function ContactSection({
  prefilledProjectType,
  prefilledNotes,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState(
    prefilledProjectType || "Custom Business Website"
  );
  const [notes, setNotes] = useState(prefilledNotes || "");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (prefilledProjectType) {
      setProjectType(prefilledProjectType);
    }
  }, [prefilledProjectType]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  const buildBriefText = () =>
    `Hi Atul! New WebCraft website inquiry:\n• Name: ${name || "Client"}\n• Business: ${
      business || "N/A"
    }\n• Phone/WhatsApp: ${phone || "N/A"}\n• Project Type: ${projectType}\n• Details: ${
      notes || "Looking to build a website."
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone / WhatsApp number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-white/10 bg-[#090d16]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e1422] to-[#080b12] p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#25D366]">
                Direct Contact
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s Build Your Website with WebCraft
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Share your business name and goals here—or tap the WhatsApp icon to
                message <strong className="text-white">Atul</strong> directly for an
                immediate response.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 p-4 transition hover:bg-[#25D366]/20"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-slate-950">
                    <WhatsAppIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-emerald-300">
                      Direct WhatsApp with Atul
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      +91 {WHATSAPP_NUMBER_DISPLAY}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:+${WHATSAPP_NUMBER_E164}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-slate-400">
                      Phone Consultation
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <p className="mt-8 text-xs text-slate-400">
              Based in India • Building fast websites for local &amp; global clients.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#070a10] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                  <CheckIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  Project Brief Ready for Atul!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Thanks, <strong className="text-white">{name}</strong>. Your inquiry for{" "}
                  <strong className="text-amber-300">{projectType}</strong> is saved. For
                  the fastest reply, send it straight to Atul&apos;s WhatsApp in one tap:
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(buildBriefText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Send Brief on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Your Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0d121d] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0d121d] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="business-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Business Name
                    </label>
                    <input
                      id="business-name"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="e.g. Apex Wellness"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0d121d] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Website Type
                    </label>
                    <select
                      id="project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0d121d] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Custom Business Websites">
                        Custom Business Website
                      </option>
                      <option value="High-Converting E-Commerce">
                        E-Commerce Online Store
                      </option>
                      <option value="SaaS & Custom Web Apps">
                        SaaS / Custom Web App
                      </option>
                      <option value="Redesigns & Speed Upgrades">
                        Website Redesign &amp; Speed Upgrade
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Project Details / Goals
                  </label>
                  <textarea
                    id="project-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell Atul about your business, pages needed, or timeline..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0d121d] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
                  >
                    Submit Project Brief
                  </button>

                  <a
                    href={buildWhatsAppUrl(buildBriefText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/50 bg-[#25D366]/10 px-5 py-3.5 text-sm font-bold text-[#4ade80] transition hover:bg-[#25D366] hover:text-slate-950"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send Directly on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
