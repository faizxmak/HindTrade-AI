"use client";

import React, { memo } from "react";
import { useProductStore } from "@/lib/store";

export const StatsTicker = memo(function StatsTicker() {
  const trustScore = useProductStore((s) => s.firmDetails?.trust_score);
  const shipments = useProductStore((s) => s.firmDetails?.shipments);
  const globalRank = useProductStore((s) => s.firmDetails?.global_rank);
  const globalPresenceCount = useProductStore((s) => Object.keys(s.firmDetails?.global_presence || {}).length);
  const moq = useProductStore((s) => s.firmDetails?.domestic_presence?.moq);

  const stats = [
    { label: "TRUST SCORE", value: `${trustScore || 0}%` },
    { label: "SHIPMENTS", value: shipments || "1000+" },
    { label: "GLOBAL RANK", value: globalRank || "TIER 1" },
    { label: "GLOBAL PRESENCE", value: `${globalPresenceCount} Countries` },
    { label: "MOQ", value: moq || "110 UNITS" },
  ];

  return (
    <div className="w-full overflow-hidden border-t border-white/5 bg-[#0A0A0A]/50 backdrop-blur-sm relative z-20">
      <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap py-3">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex items-center px-8 border-r border-white/5 last:border-0">
            <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 uppercase mr-3">
              {stat.label}
            </span>
            <span className="font-sans text-xs text-[#D4CAA3] font-semibold tracking-wide uppercase">
              {stat.value}
            </span>
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {stats.map((stat, idx) => (
          <div key={`dup-${idx}`} className="flex items-center px-8 border-r border-white/5 last:border-0">
            <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 uppercase mr-3">
              {stat.label}
            </span>
            <span className="font-sans text-xs text-[#D4CAA3] font-semibold tracking-wide uppercase">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});
