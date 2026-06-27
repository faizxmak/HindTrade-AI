"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, Download, Clock, Cpu } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

export function TradePassportModule({ asset }: Props) {
  const { tradePassport: tp } = asset;

  return (
    <section id="module-08" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="08" label="Trade Passport" color="text-[#D4CAA3]" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Passport card */}
        <div>
          {/* The passport "card" — editorial centerpiece */}
          <div className="relative border border-white/10 bg-gradient-to-br from-[#0d0b07] to-[#090909] p-8 overflow-hidden">
            {/* Corner marks */}
            {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-4 h-4 border-white/10 ${
                  i === 0 ? "border-t border-l" : i === 1 ? "border-t border-r" : i === 2 ? "border-b border-l" : "border-b border-r"
                }`}
              />
            ))}

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-1">Republic of India</div>
                <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-400 uppercase">HindTrade AI · Sovereign Trade Document</div>
              </div>
              <Shield className="w-6 h-6 text-zinc-600" />
            </div>

            <div className="mb-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-1">Passport ID</div>
              <div className="font-sans text-sm text-white font-bold tracking-widest">{tp.passportId}</div>
            </div>

            <div className="mb-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-1">Trade Asset</div>
              <div className="font-serif text-2xl text-white font-light">{asset.name}</div>
              <div className="font-sans text-[10px] text-zinc-500 mt-0.5 uppercase">{asset.exportSku}</div>
            </div>

            {/* Export readiness score — the centerpiece metric */}
            <div className="mb-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">Export Readiness Score</div>
              <div className="flex items-end gap-3 mb-2">
                <span className="font-serif text-6xl text-[#DEFF9A] font-light leading-none">{tp.exportReadyScore}</span>
                <span className="font-sans text-sm text-zinc-500 mb-1">/100</span>
              </div>
              <div className="h-2 bg-white/[0.04] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tp.exportReadyScore}%` }}
                  transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-[#D4CAA3] to-[#DEFF9A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.05]">
              <div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest mb-0.5">Issued</div>
                <div className="font-sans text-sm text-zinc-300">{tp.issueDate}</div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest mb-0.5">Validity</div>
                <div className="font-sans text-sm text-zinc-300">{tp.validityMonths} Months</div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest mb-0.5">AI Generated</div>
                <div className="font-sans text-sm text-white">{tp.aiGenerated ? "YES" : "NO"}</div>
              </div>
            </div>

            {/* Machine-readable strip at bottom */}
            <div className="mt-6 pt-4 border-t border-white/[0.05]">
              <div className="font-sans text-[10px] tracking-[0.05em] text-zinc-700 break-all">
                {tp.passportId.replace(/-/g, "")}{"0".repeat(32 - tp.passportId.replace(/-/g, "").length)}&lt;&lt;HINDTRADE
              </div>
            </div>
          </div>

          {/* Download CTA */}
          <div className="mt-4 border border-white/[0.06] flex items-center justify-between px-6 py-4">
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-0.5">PDF Trade Passport</div>
              <div className="font-sans text-[10px] text-zinc-500">Request access to download full dossier</div>
            </div>
            <div className="flex items-center gap-2 px-5 py-3 border border-white/10 font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
              <Download className="w-3.5 h-3.5" />
              Coming Soon
            </div>
          </div>
        </div>

        {/* Right: Version history */}
        <div>
          <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-5 flex items-center gap-2">
            <Clock className="w-3 h-3" /> Revision History
          </div>
          <div className="space-y-4">
            {tp.versionHistory.map((v, i) => (
              <motion.div
                key={v.version}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4 pb-4 border-b border-white/[0.04] last:border-0"
              >
                <div className="shrink-0 text-right w-12">
                  <div className="font-sans text-sm text-white font-bold">{v.version}</div>
                  <div className="font-sans text-[10px] text-zinc-600 mt-0.5">{v.date}</div>
                </div>
                <div className="flex-1">
                  <div className="font-sans text-xs text-zinc-400 font-light leading-snug">{v.changes}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* AI generation notice */}
          <div className="mt-8 border border-white/[0.05] bg-white/[0.02] p-5">
            <div className="flex items-center gap-2 font-sans text-[10px] tracking-[0.1em] text-[#22D3EE]/70 uppercase mb-3">
              <Cpu className="w-3 h-3" /> AI Generation Protocol
            </div>
            <div className="font-sans text-xs text-zinc-500 font-light leading-relaxed">
              This Trade Passport was generated by Agent Ekayan v{asset.tradeIntelligence.agentEkayanVersion.replace("v", "")} using real-time compliance data, HSN classification, and manufacturing telemetry from the Himrock Exports production network.
            </div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
