"use client";

import React, { useState } from "react";
import {
  CloseIcon,
  WhatsAppIcon,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from "./Icons";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState(
    "Hi Atul! I'd like to build a website with WebCraft."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp Direct Chat with Atul"
          className="w-80 overflow-hidden rounded-2xl border border-white/15 bg-[#0d111a] shadow-2xl shadow-black/70"
        >
          <div className="flex items-center justify-between bg-[#10261a] px-4 py-3.5 border-b border-emerald-500/20">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-slate-950">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Chat with Atul</p>
                <p className="text-[11px] text-emerald-300">
                  WebCraft • +91 {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat box"
              className="cursor-pointer rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4">
            <p className="text-xs leading-relaxed text-slate-300">
              Send your business name or website idea straight to Atul on WhatsApp:
            </p>
            <textarea
              rows={3}
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              aria-label="WhatsApp message to Atul"
              className="mt-2.5 w-full rounded-xl border border-white/15 bg-[#070a10] p-3 text-xs text-white placeholder-slate-500 focus:border-[#25D366] focus:outline-none"
            />
            <a
              href={buildWhatsAppUrl(quickMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Start WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {!open && (
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[#25D366]/40 bg-[#0d111a]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-[#25D366] sm:inline-flex sm:items-center sm:gap-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366]" />
            <span>WhatsApp Atul • {WHATSAPP_NUMBER_DISPLAY}</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open WhatsApp direct contact"
          aria-expanded={open}
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-slate-950 shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-105 active:scale-95"
        >
          {open ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <WhatsAppIcon className="h-7 w-7" />
          )}
        </button>
      </div>
    </div>
  );
}
