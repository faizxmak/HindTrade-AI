"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { TRADE_ASSETS } from "@/lib/showroom-products";

const TELEMETRY_DATA = [
  { label: "Verified Partners", value: "485", live: true },
  { label: "Export Ready Assets", value: "18,420", live: true },
  { label: "AI Classification", value: "96.8%", live: true },
  { label: "Sovereign Escrow", value: "100%", live: false },
  { label: "Trade Intelligence", value: "COMPLETED", live: true },
  { label: "Countries Served", value: "42", live: false },
  { label: "Compliance Check", value: "VERIFIED", live: true },
  { label: "Active Nodes", value: "14", live: true },
];

export function HeroStats() {
  const router = useRouter();
  
  // Duplicate array for seamless infinite scroll
  const marqueeItems = [...TELEMETRY_DATA, ...TELEMETRY_DATA];

  return (
    <div className="w-full mt-24 mb-32 overflow-hidden relative py-10" style={{ maskImage: "linear-gradient(to right, transparent 0, black 128px, black calc(100% - 128px), transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0, black 128px, black calc(100% - 128px), transparent 100%)" }}>
      <div className="flex w-[200%] md:w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] group">
        <div className="flex gap-6 px-3">
          {marqueeItems.map((item, idx) => (
            <div 
              key={idx}
              className="w-72 h-40 bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all duration-500 hover:scale-105 hover:bg-white/[0.05] hover:border-white/30 hover:shadow-[0_0_30px_rgba(212,202,163,0.1)] relative overflow-hidden shrink-0"
              onClick={() => {
                if (item.label === "Export Ready Assets") {
                  document.getElementById("b2b-grid")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {/* Tech Accent Grid */}
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
              
              <div className="relative z-10 w-full flex justify-between items-start">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
                  {item.label}
                </div>
                {item.live && (
                  <div className="h-1.5 w-1.5 rounded-full bg-[#D4CAA3] animate-pulse" />
                )}
              </div>
              
              <div className="relative z-10 font-serif text-3xl lg:text-4xl text-white font-light tracking-tight">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
