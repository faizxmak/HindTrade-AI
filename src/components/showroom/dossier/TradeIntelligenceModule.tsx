"use client";
import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Globe } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

const RISK_COLORS = {
  low: { text: "text-emerald-400", border: "border-white/[0.05]", bg: "bg-white/[0.02]" },
  medium: { text: "text-white", border: "border-white/[0.05]", bg: "bg-white/[0.02]" },
  high: { text: "text-red-400", border: "border-white/[0.05]", bg: "bg-white/[0.02]" },
};

export function TradeIntelligenceModule({ asset }: Props) {
  const { tradeIntelligence: ti } = asset;

  return (
    <section id="module-03" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="03" label="Trade Intelligence" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* HSN + Confidence */}
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">ITC-HS Classification</div>
            <div className="font-sans text-2xl text-white font-bold mb-1">{ti.hsnCode}</div>
            <div className="font-sans text-sm text-zinc-400">{ti.chapter}</div>
          </div>

          {/* Confidence meter */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">
              Agent Ekayan HSN Confidence
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="font-serif text-3xl text-white font-light leading-none">{ti.hsnConfidence}%</span>
            </div>
            <div className="h-1.5 bg-white/[0.04] overflow-hidden mb-3 rounded-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${ti.hsnConfidence}%` }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-zinc-700 to-white"
              />
            </div>
            <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-[0.1em]">
              Agent: {ti.agentEkayanVersion}
            </div>
          </div>

          {/* GRI rules */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">GRI Rules Applied</div>
            <div className="space-y-2">
              {ti.griRulesApplied.map((rule) => (
                <div key={rule} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-white/20 shrink-0" />
                  <span className="font-sans text-sm text-zinc-400">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle: Markets + Export value */}
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Export Value (12mo)
            </div>
            <div className="font-serif text-3xl text-white font-light mb-2">
              ${(ti.exportValueUsd / 1000).toFixed(0)}K USD
            </div>
            <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-[0.1em]">Annual gross, FOB India</div>
          </div>

          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" /> Target Markets
            </div>
            <div className="flex flex-wrap gap-2">
              {ti.targetMarkets.map((market) => (
                <span
                  key={market}
                  className="font-sans text-xs px-3 py-1.5 border border-white/10 text-zinc-300 tracking-wide uppercase rounded"
                >
                  {market}
                </span>
              ))}
            </div>
          </div>

          {/* Country restrictions */}
          {ti.countryRestrictions.length > 0 && (
            <div className="bg-red-500/[0.02] border border-red-500/10 rounded-xl p-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-red-400/70 uppercase mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Country Restrictions
              </div>
              <div className="space-y-3">
                {ti.countryRestrictions.map((r) => (
                  <div key={r.country} className="flex justify-between items-center border-b border-red-500/10 pb-2">
                    <span className="font-sans text-sm text-zinc-400 uppercase">{r.country}</span>
                    <span className={`font-sans text-xs uppercase tracking-wide px-2 py-0.5 border rounded ${
                      r.type === "ban" ? "border-red-500/30 text-red-400" : "border-amber-500/30 text-amber-400"
                    }`}>
                      {r.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {ti.countryRestrictions.length === 0 && (
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-2">Country Restrictions</div>
              <div className="font-sans text-sm text-emerald-400 font-bold">NONE — All primary markets clear</div>
            </div>
          )}
        </div>

        {/* Right: Trade risks */}
        <div>
          <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Trade Risk Assessment</div>
          <div className="space-y-3">
            {ti.tradeRisks.map((risk, i) => {
              const c = RISK_COLORS[risk.severity];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-6 border rounded-xl ${c.border} ${c.bg}`}
                >
                  <div className={`font-sans text-[10px] tracking-[0.1em] uppercase mb-2 ${c.text}`}>
                    {risk.severity.toUpperCase()} RISK
                  </div>
                  <div className="font-sans text-sm text-zinc-400 font-medium leading-snug">{risk.label}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Overall risk */}
          <div className="mt-4 p-6 bg-white/[0.02] border border-white/[0.05] rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-2">Overall AI Risk Rating</div>
            <div className={`font-serif text-3xl font-light ${RISK_COLORS[asset.aiLayer.riskAgent.overallRisk].text}`}>
              {asset.aiLayer.riskAgent.overallRisk.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
