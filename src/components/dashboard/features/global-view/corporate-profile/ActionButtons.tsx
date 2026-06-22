"use client";

import React from "react";

export function ActionButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4 mt-8 w-full">
      {/* Primary CTA: Request Quotation */}
      <button className="px-6 py-3 font-sans text-[11px] font-semibold tracking-[0.15em] uppercase border border-[#D4CAA3] bg-[#D4CAA3] text-black hover:bg-transparent hover:text-[#D4CAA3] transition-all duration-300">
        Request Quotation
      </button>

      {/* Secondary CTA: Download Export Profile */}
      <button
        onClick={() => window.print()}
        className="px-6 py-3 font-sans text-[11px] font-semibold tracking-[0.15em] uppercase border border-white/10 bg-transparent text-zinc-300 hover:bg-white/[0.03] hover:border-white/20 transition-all duration-300"
      >
        Download Export Profile
      </button>
    </div>
  );
}
