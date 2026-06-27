"use client";

import React from "react";

const COMPARISON_DATA = [
  { 
    t: "Generic Marketplaces (Unverified traders & high scam risk)", 
    h: "Physically Verified MSME Nodes (Ground-truth factory data)" 
  },
  { 
    t: "Hidden Middleman Taxes (Opaque broker markups)", 
    h: "Direct Factory-Floor Pricing (Transparent cost structures)" 
  },
  { 
    t: "Unsecured Wire Transfers (High default risk & LC delays)", 
    h: "Institutional Escrow Security (Milestone-based fund release)" 
  },
  { 
    t: "Blind Compliance (Static PDFs, high risk of border rejection)", 
    h: "Live AI Verification (Real-time ISO/CE/FDA cross-checks)" 
  },
  { 
    t: "Scattered Email Chains (Lost specs, missed deadlines)", 
    h: "Sovereign Trade OS (Centralized, A-to-Z managed execution)" 
  }
];

export function WhyHindTrade() {
  return (
    <div className="w-full">
      <div className="mb-12">
        <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-wrap:balance] mb-4">
          Why HindTrade AI?
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-zinc-600" />
          <p className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase">
            Risk Mitigation // Structural Integrity
          </p>
        </div>
      </div>
      
      <div className="border border-zinc-800/50 bg-[#0A0A0A] rounded-lg overflow-hidden">
        
        {/* Table Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-zinc-800/50">
          <div className="p-6 md:p-8 font-serif text-xl md:text-2xl text-zinc-500 font-light bg-[#050505]">
            Traditional Sourcing
          </div>
          <div className="p-6 md:p-8 font-serif text-xl md:text-2xl text-[#D4CAA3] font-light border-t md:border-t-0 md:border-l border-zinc-800/50 bg-[#111111]">
            HindTrade AI
          </div>
        </div>

        {/* Table Body */}
        {COMPARISON_DATA.map((row, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-2 border-b border-zinc-800/50 last:border-0 hover:bg-white/[0.01] transition-colors duration-300">
            
            {/* Traditional Cell (Risk) */}
            <div className="p-6 md:p-8 font-sans text-sm text-zinc-500 font-light flex items-start md:items-center bg-[#050505]">
              <div className="flex-shrink-0 w-1 h-1 bg-red-900/50 rounded-full mt-2 md:mt-0 mr-4" />
              <span>{row.t}</span>
            </div>
            
            {/* HindTrade Cell (Security) */}
            <div className="p-6 md:p-8 font-sans text-sm text-white font-light border-t md:border-t-0 md:border-l border-zinc-800/50 bg-[#111111] flex items-start md:items-center">
              <div className="flex-shrink-0 w-1.5 h-1.5 bg-[#D4CAA3] rounded-full animate-pulse mr-4 shadow-[0_0_8px_rgba(212,202,163,0.6)] mt-2 md:mt-0" />
              <span>{row.h}</span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
