"use client";

import React from "react";
import { buildAgencyWhatsAppUrl } from "@/data/webcraft";

export function WhatsAppSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16.004c0 2.255.59 4.457 1.71 6.397L3.1 28.8l6.58-1.725a12.74 12.74 0 0 0 6.324 1.662h.005c7.06 0 12.8-5.74 12.8-12.797 0-3.42-1.332-6.635-3.75-9.055A12.71 12.71 0 0 0 16.004 3.2zm0 23.38h-.004a10.6 10.6 0 0 1-5.41-1.482l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.58 10.58 0 0 1-1.622-5.68c0-5.855 4.765-10.62 10.624-10.62 2.836 0 5.502 1.105 7.506 3.11a10.55 10.55 0 0 1 3.11 7.51c0 5.858-4.765 10.576-10.698 10.576zm5.824-7.96c-.319-.16-1.887-.93-2.18-1.037-.292-.106-.505-.16-.718.16-.213.318-.824 1.037-1.01 1.25-.186.212-.372.24-.69.08-.32-.16-1.348-.497-2.568-1.584-.95-.847-1.59-1.894-1.776-2.213-.186-.32-.02-.492.14-.65.144-.144.32-.373.479-.56.16-.186.213-.318.32-.53.106-.213.053-.4-.027-.56-.08-.16-.718-1.73-.984-2.368-.26-.623-.523-.538-.718-.548-.186-.01-.399-.01-.612-.01-.213 0-.558.08-.85.4-.293.318-1.117 1.09-1.117 2.66s1.144 3.086 1.303 3.298c.16.213 2.25 3.437 5.452 4.82.762.328 1.356.525 1.82.672.764.243 1.46.208 2.01.126.613-.092 1.887-.771 2.153-1.516.266-.745.266-1.383.186-1.516-.08-.133-.292-.213-.612-.373z" />
    </svg>
  );
}

export function InstagramSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function FloatingAgencyWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-50 group flex items-center gap-3">
      <span
        className="hidden md:inline-flex items-center px-3.5 py-2 rounded-full bg-[#0b1020]/95 backdrop-blur-md text-white text-xs font-medium border border-cyan-400/35 shadow-xl opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
        aria-hidden="true"
      >
        Chat with Atul on WhatsApp
      </span>

      <a
        href={buildAgencyWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WebCraft by Atul on WhatsApp"
        className="wc-whatsapp-pulse flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform duration-300 hover:scale-105 hover:bg-[#1fb959]"
      >
        <WhatsAppSvg className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </div>
  );
}
