import React from "react";

export function AgencyLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-500 p-[1.5px] shadow-[0_0_24px_rgba(59,130,246,0.4)]">
        <div className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-[#070b15]">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 6.5L7.2 17.5L12 8.5L16.8 17.5L21 6.5"
              stroke="url(#wcGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="wcGrad" x1="3" y1="6.5" x2="21" y2="17.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" />
                <stop offset="0.5" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#A855F7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="leading-none">
        <span className="block font-display text-[17px] font-bold tracking-tight text-white">
          WebCraft
        </span>
        <span className="mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/90">
          by Atul
        </span>
      </div>
    </div>
  );
}
