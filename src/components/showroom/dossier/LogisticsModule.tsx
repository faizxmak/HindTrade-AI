"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Anchor, BarChart2, Package } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

const TABS = ["Container Visualization", "Freight Matrix", "Transit Routes"] as const;
type Tab = typeof TABS[number];

const PORTS = [
  { key: "hamburg", label: "Hamburg, DE", flag: "🇩🇪" },
  { key: "rotterdam", label: "Rotterdam, NL", flag: "🇳🇱" },
  { key: "losAngeles", label: "Los Angeles, US", flag: "🇺🇸" },
  { key: "dubai", label: "Dubai, UAE", flag: "🇦🇪" },
] as const;

export function LogisticsModule({ asset }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Freight Matrix");
  const { logistics: log } = asset;

  return (
    <section id="module-07" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="07" label="Logistics Orchestration" color="text-[#22D3EE]" />

      {/* Key logistics stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Nearest Port", value: log.nearestPort, icon: <Anchor className="w-3.5 h-3.5" /> },
          { label: "Port Code", value: log.portCode, icon: <Package className="w-3.5 h-3.5" /> },
          { label: "EU HS Code", value: log.hsCode_eu, icon: <BarChart2 className="w-3.5 h-3.5" /> },
          { label: "Container Fill", value: `${log.containerUtilization.fillRate}%`, icon: <Package className="w-3.5 h-3.5" /> },
        ].map(({ label, value, icon }) => (
          <div key={label} className="border border-white/[0.06] bg-white/[0.01] p-4">
            <div className="flex items-center gap-1.5 font-sans text-[10px] text-zinc-500 uppercase tracking-widest mb-2">
              {icon} {label}
            </div>
            <div className="font-sans text-sm text-white font-bold uppercase tracking-wide">{value}</div>
          </div>
        ))}
      </div>

      {/* Internal tabs */}
      <div className="border border-white/[0.07]">
        <div className="flex border-b border-white/[0.07]">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 font-sans text-[10px] tracking-[0.1em] uppercase transition-all ${
                activeTab === tab
                  ? "text-[#22D3EE] bg-white/[0.02] border-b border-[#22D3EE]"
                  : "text-zinc-600 hover:text-zinc-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6 min-h-[240px]">
          <AnimatePresence mode="wait">
            {activeTab === "Container Visualization" && (
              <motion.div
                key="container"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-5">
                  {log.containerUtilization.type} Container Utilization
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    {/* Visual container fill */}
                    <div
                      className="w-full h-20 border border-[#22D3EE]/15 bg-[#010a0e] relative overflow-hidden mb-3"
                      style={{
                        backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(34,211,238,0.03) 5px, rgba(34,211,238,0.03) 6px)"
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${log.containerUtilization.fillRate}%` }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-[#22D3EE]/10 border-r border-[#22D3EE]/30 relative"
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-sans text-sm text-white font-bold">
                            {log.containerUtilization.fillRate}% FILLED
                          </span>
                        </div>
                      </motion.div>
                    </div>
                    <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
                      Cargo space: {log.containerUtilization.cbm} CBM utilized
                    </div>
                  </div>
                  <div className="space-y-3">
                    <SpecRow label="UNITS" value={log.containerUtilization.units.toLocaleString()} />
                    <SpecRow label="CBM USED" value={`${log.containerUtilization.cbm} m³`} />
                    <SpecRow label="FILL RATE" value={`${log.containerUtilization.fillRate}%`} />
                  </div>
                </div>
                <div className="mt-4 border-t border-white/[0.04] pt-4 font-sans text-xs text-zinc-500 font-light leading-relaxed">
                  {log.packagingNotes}
                </div>
              </motion.div>
            )}

            {activeTab === "Freight Matrix" && (
              <motion.div
                key="freight"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-5">
                  Estimated Freight Cost (USD, {log.containerUtilization.type} Container)
                </div>
                <div className="space-y-3">
                  {PORTS.map(({ key, label, flag }) => {
                    const cost = log.freightEstimateUsd[key as keyof typeof log.freightEstimateUsd];
                    const maxCost = Math.max(...Object.values(log.freightEstimateUsd));
                    const pct = (cost / maxCost) * 100;
                    return (
                      <div key={key} className="flex items-center gap-4 py-3 border-b border-white/[0.04]">
                        <span className="text-base shrink-0">{flag}</span>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="font-sans text-sm text-zinc-300 uppercase tracking-wide">{label}</span>
                            <span className="font-sans text-sm text-white font-bold">USD {cost.toLocaleString()}</span>
                          </div>
                          <div className="h-1 bg-white/[0.04]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="h-full bg-[#22D3EE]/40"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
                  * Spot-rate estimate. Final quoted at RFQ stage. Hamburg data seeded from Himrock landed-cost model.
                </div>
              </motion.div>
            )}

            {activeTab === "Transit Routes" && (
              <motion.div
                key="transit"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-5">
                  Origin: {log.nearestPort} — Transit Days (Sea Freight, FCL)
                </div>
                <div className="space-y-3">
                  {PORTS.map(({ key, label, flag }) => {
                    const days = log.transitDays[key as keyof typeof log.transitDays];
                    const maxDays = Math.max(...Object.values(log.transitDays));
                    const pct = (days / maxDays) * 100;
                    return (
                      <div key={key} className="flex items-center gap-4 py-3 border-b border-white/[0.04]">
                        <span className="text-base shrink-0">{flag}</span>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="font-sans text-sm text-zinc-300 uppercase tracking-wide">{label}</span>
                            <span className="font-sans text-sm text-white font-bold">{days} Days</span>
                          </div>
                          <div className="h-1 bg-white/[0.04]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="h-full bg-[#D4CAA3]/30"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/[0.04]">
      <span className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">{label}</span>
      <span className="font-sans text-[10px] text-zinc-300">{value}</span>
    </div>
  );
}
