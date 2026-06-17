"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

import { useProductStore } from "@/lib/store";

export function BusinessSignals() {
  const [isPaused, setIsPaused] = useState(false);
  const { firmDetails } = useProductStore();

  const metrics = (firmDetails as any).performanceMetrics || (firmDetails as any).metrics || {};
  const currentDomestic = firmDetails?.domestic_presence || {};
  const activeMarketsCount = firmDetails?.global_presence ? Object.keys(firmDetails.global_presence).length : 0;

  const TICKER_ITEMS = [
    { label: "Shipment Success",   value: metrics.shipment_success || "98.2%" },
    { label: "Avg Lead Time",      value: metrics.avg_lead_time || "14 Days" },
    { label: "Active Markets",     value: activeMarketsCount > 0 ? `${activeMarketsCount} Countries` : "12+ Countries" },
    { label: "Trust Score",        value: firmDetails.trust_score ? `${firmDetails.trust_score}/100` : "Pending" },
    { label: "MOQ",                value: currentDomestic.moq || "No Data" },
    { label: "Shipments",          value: firmDetails.shipments || "0+" },
    { label: "Rank",               value: firmDetails.global_rank || "TIER 1" },
  ];

  const ITEMS = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      className="BusinessSignals relative w-full border-y border-white/5 backdrop-blur-xl overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Left edge fade */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      {/* Right edge fade */}
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

      {/* Marquee track */}
      <motion.div
        className="BusinessSignals_track flex items-center whitespace-nowrap py-6"
        animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 38,
            ease: "linear",
          },
        }}
      >
        {ITEMS.map(({ label, value }, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            {/* Data point */}
            <div className="flex items-center gap-4 px-12">
              <span className="text-sm tracking-[0.2em] font-serif text-[#D4CAA3]/80 uppercase">
                {label}
              </span>
              <span className="text-base font-serif font-semibold tracking-[0.15em] text-[#22D3EE] drop-shadow-[0_0_5px_rgba(34,211,238,0.4)]">
                {value}
              </span>
            </div>

            {/* Cyan diamond divider */}
            <span className="text-[#22D3EE]/30 text-[8px] shrink-0 select-none">
              ◆
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
