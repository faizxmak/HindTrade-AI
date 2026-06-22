"use client";

import React from "react";
import { useProductStore } from "@/lib/store";

import { useFieldSync } from "@/hooks/useFieldSync";

export function MetricsLedger() {
  const iecStatus = useProductStore((s) => s.firmDetails?.iec_status);
  const shipments = useProductStore((s) => s.firmDetails?.shipments);
  const yearsInTrade = useProductStore((s) => s.firmDetails?.years_in_trade);
  const location = useProductStore((s) => s.firmDetails?.location);
  const globalRank = useProductStore((s) => s.firmDetails?.global_rank);
  const netWorth = useProductStore((s) => s.firmDetails?.net_worth);
  const slug = useProductStore((s) => s.firmDetails?.slug);
  const isEditMode = useProductStore((s) => s.isEditMode);

  const { handleFieldSync } = useFieldSync(slug);

  const metrics = [
    { label: "IEC Status", field: "iec_status", value: iecStatus || "VERIFIED" },
    { label: "Shipments", field: "shipments", value: shipments || "1000+" },
    { label: "Years In Trade", field: "years_in_trade", value: yearsInTrade ? `${yearsInTrade} YRS` : "51 YRS" },
    { label: "Location", field: "location", value: location || "Jalandhar" },
    { label: "Global Rank", field: "global_rank", value: globalRank || "TIER 1" },
    { label: "Net Worth", field: "net_worth", value: netWorth || "50CR" },
  ];

  return (
    <div className="w-full bg-zinc-950/40 backdrop-blur-md p-6 md:p-8 mb-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 rounded-none border border-[#D4CAA3]/10 shadow-[0_0_20px_rgba(212,202,163,0.03)] transition-all duration-300 ease-out hover:scale-[1.03] hover:border-[#D4CAA3]/25 hover:shadow-[0_0_30px_rgba(212,202,163,0.25)] cursor-pointer">
      {metrics.map((m, idx) => (
        <div
          key={m.field}
          className={`flex flex-col gap-y-1.5 ${idx === 0
              ? "border-l-0 pl-0 lg:first:border-l-0 lg:first:pl-0"
              : "border-l-0 pl-0 lg:border-l lg:border-white/5 lg:pl-4"
            }`}
        >
          <span className="font-sans text-[9px] tracking-[0.22em] text-zinc-500 uppercase font-semibold block">
            {m.label}
          </span>
          {isEditMode ? (
            <input
              type="text"
              defaultValue={String(m.value).replace(' YRS', '')}
              onBlur={(e) => void handleFieldSync(m.field, e.target.value)}
              className="bg-transparent text-white font-sans text-xs md:text-sm font-bold tracking-wider focus:outline-none border-b border-white/10 focus:border-[#D4CAA3] uppercase w-full py-0.5 mt-1"
            />
          ) : (
            <span className="font-sans text-xs md:text-sm text-zinc-100 font-bold tracking-wider uppercase block mt-1">
              {m.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
