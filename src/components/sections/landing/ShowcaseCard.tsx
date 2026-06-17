'use client';

import React from 'react';

interface ShowcaseCardProps {
  onViewDashboard: () => void;
}

export function ShowcaseCard({ onViewDashboard }: ShowcaseCardProps) {
  return (
    <section className="relative bg-[#0A0A0A] py-16 flex items-center justify-center">
      <div className="w-full max-w-3xl mx-auto px-6">
        <div className="relative w-full bg-zinc-950/80 border border-white/5 p-8 backdrop-blur-md rounded-none shadow-2xl">

          {/* Top Badge Framework */}
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
              <span className="font-sans text-[9px] tracking-[0.2em] text-zinc-400 uppercase font-bold">
                VERIFIED EXPORTER • LIVE
              </span>
            </div>
            <span className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase">IN</span>
          </div>

          {/* Main Entity Title Anchor */}
          <div className="text-center space-y-1 mb-8">
            <h2 className="font-serif text-3xl md:text-4xl tracking-[0.15em] text-white uppercase font-normal selection:bg-[#D4CAA3]/20">
              AKSHAY SPORTS
            </h2>
            <span className="font-sans text-[9px] tracking-[0.3em] text-zinc-500 uppercase font-medium">
              EST. 1980
            </span>
          </div>

          {/* Technical Profile Ledger Matrix Rows */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-left mb-8 max-w-xl mx-auto">
            <div>
              <span className="block font-sans text-[8px] text-zinc-500 tracking-wider uppercase mb-0.5">DEALS IN</span>
              <span className="font-sans text-xs text-zinc-300 font-medium tracking-wide">Sports Goods, Premium Leather, Athletic Gear</span>
            </div>
            <div>
              <span className="block font-sans text-[8px] text-zinc-500 tracking-wider uppercase mb-0.5">MARKETS</span>
              <span className="font-sans text-xs text-zinc-300 font-medium tracking-wide">USA, United Kingdom, UAE, Australia</span>
            </div>
          </div>

          {/* Quantizable Operational Telemetry Stats */}
          <div className="grid grid-cols-3 gap-4 border-t border-b border-white/[0.03] py-6 my-6 text-center max-w-xl mx-auto">
            <div>
              <span className="block font-sans text-[8px] text-zinc-500 tracking-widest uppercase mb-1">SHIPMENTS</span>
              <span className="font-serif text-xl text-white">120+</span>
            </div>
            <div>
              <span className="block font-sans text-[8px] text-zinc-500 tracking-widest uppercase mb-1">EXPERIENCE</span>
              <span className="font-serif text-xl text-white">12 Yrs</span>
            </div>
            <div>
              <span className="block font-sans text-[8px] text-zinc-500 tracking-widest uppercase mb-1">NET WORTH</span>
              <span className="font-serif text-xl text-[#D4CAA3]">₹12 Cr</span>
            </div>
          </div>

          {/* Primary Action Button Refactor: View Profile Transition */}
          <div className="flex justify-center mt-8">
            <button
              onClick={onViewDashboard}
              className="flex items-center gap-2 px-8 py-3 bg-white text-black font-sans text-[10px] tracking-[0.25em] font-bold uppercase hover:bg-[#D4CAA3] transition-all duration-300 group rounded-none"
            >
              <span>VIEW PROFILE</span>
              <span className="text-[8px] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                ↗
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
