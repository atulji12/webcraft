"use client";

import React, { useState } from "react";
import { CloseIcon, WhatsAppIcon, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from "./Icons";

interface EstimatorModalProps {
  open: boolean;
  onClose: () => void;
  onContinueToForm: (projectType: string, notes: string) => void;
}

const QUICK_TYPES = [
  "Custom Business Websites",
  "High-Converting E-Commerce",
  "SaaS & Custom Web Apps",
  "Redesigns & Speed Upgrades",
];

export default function EstimatorModal({
  open,
  onClose,
  onContinueToForm,
}: EstimatorModalProps) {
  const [selectedType, setSelectedType] = useState(QUICK_TYPES[0]);
  const [bizName, setBizName] = useState("");
  const [goal, setGoal] = useState("");

  if (!open) return null;

  const waMessage = `Hi Atul! I'd like a website from WebCraft.\n• Business Name: ${
    bizName || "My Business"
  }\n• Website Type: ${selectedType}\n• Goal: ${goal || "Get more leads & look premium"}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-start-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0d111a] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-amber-400">
              WebCraft Quick Brief
            </span>
            <h3
              id="quick-start-title"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white"
            >
              Launch Your Website with Atul
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-xl border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
              1. What are we building?
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {QUICK_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                    selectedType === type
                      ? "border-amber-400 bg-amber-400/15 text-amber-200"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-biz-name"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              2. Business Name
            </label>
            <input
              id="modal-biz-name"
              type="text"
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              placeholder="e.g. Zenith Dental Clinic"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070a10] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="modal-goal"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              3. Key Features / Timeline
            </label>
            <textarea
              id="modal-goal"
              rows={2}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Booking form, WhatsApp leads, launch in 7 days"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070a10] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Send on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onContinueToForm(
                selectedType,
                `Business: ${bizName || "TBD"} | Goals: ${goal || "Custom build"}`
              );
              onClose();
            }}
            className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Fill Detailed Contact Form Instead
          </button>
        </div>
      </div>
    </div>
  );
}
