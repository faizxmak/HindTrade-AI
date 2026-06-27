"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle2, Clock } from "lucide-react";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

const STATUS_COLORS = {
  active: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  "pending-certification": "text-amber-400 border-amber-400/30 bg-amber-400/5",
  restricted: "text-red-400 border-red-400/30 bg-red-400/5",
};

export function IndustrialIdentityModule({ asset }: Props) {
  return (
    <section id="module-01" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="01" label="Industrial Identity" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
        {/* Left: Core identity matrix */}
        <div>
          <h2 className="font-serif text-5xl md:text-6xl text-white font-light leading-[1.05] tracking-tight mb-2">
            {asset.name}
          </h2>
          <p className="font-sans text-sm tracking-[0.1em] text-zinc-500 uppercase mb-8">
            {asset.subtitle}
          </p>

          <div className="space-y-0">
            {[
              { label: "EXPORT SKU", value: asset.exportSku, highlight: true },
              { label: "PRODUCT FAMILY", value: asset.productFamily },
              { label: "REVISION", value: asset.revision },
              { label: "LAST VERIFIED", value: asset.lastVerified },
              { label: "COUNTRY OF ORIGIN", value: asset.commercial.countryOfOrigin },
              { label: "PASSPORT ID", value: asset.tradePassport.passportId },
            ].map(({ label, value, highlight }) => (
              <DataRow key={label} label={label} value={value} highlight={highlight} />
            ))}
          </div>
        </div>

        {/* Right: Status + scores */}
        <div className="space-y-4">
          {/* Export status */}
          <div className={`flex items-center gap-3 px-5 py-4 border rounded-xl ${STATUS_COLORS[asset.exportStatus]}`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] uppercase opacity-60 mb-0.5">Export Status</div>
              <div className="font-sans text-sm font-bold uppercase tracking-wide">
                {asset.exportStatus.replace(/-/g, " ")}
              </div>
            </div>
          </div>

          {/* Export ready score */}
          <div className="border border-white/[0.06] bg-white/[0.02] p-6 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">
              Export Readiness Score
            </div>
            <div className="flex items-end gap-3 mb-3">
              <span className="font-serif text-5xl text-emerald-400 font-light leading-none">
                {asset.tradePassport.exportReadyScore}
              </span>
              <span className="font-sans text-sm text-zinc-500 mb-1">/100</span>
            </div>
            <div className="h-1.5 bg-white/[0.05] overflow-hidden rounded-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${asset.tradePassport.exportReadyScore}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                className="h-full bg-gradient-to-r from-zinc-600 to-white"
              />
            </div>
          </div>

          {/* Verified by */}
          <div className="flex items-center gap-3 border border-white/[0.06] px-5 py-4 bg-white/[0.02] rounded-xl">
            <Shield className="w-4 h-4 text-zinc-400 shrink-0" />
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-0.5">Verified By</div>
              <div className="font-sans text-sm text-white font-bold">
                HindTrade AI · Agent Ekayan {asset.tradeIntelligence.agentEkayanVersion}
              </div>
            </div>
          </div>

          {/* Version history */}
          <div className="border border-white/[0.06] p-5 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-4 flex items-center gap-2">
              <Clock className="w-3 h-3" /> Passport Version History
            </div>
            <div className="space-y-2">
              {asset.tradePassport.versionHistory.map((v) => (
                <div key={v.version} className="flex gap-3 text-left">
                  <span className="font-sans text-sm text-white font-bold shrink-0 mt-0.5">{v.version}</span>
                  <div>
                    <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-0.5">{v.date}</div>
                    <div className="font-sans text-sm text-zinc-400">{v.changes}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DataRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center py-3.5 border-b border-white/[0.04] hover:bg-white/[0.01] px-1 transition-colors">
      <span className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase">{label}</span>
      <span className={`font-sans text-sm ${highlight ? "text-white font-bold" : "text-zinc-300"}`}>{value}</span>
    </div>
  );
}

export function ModuleHeader({ number, label, color = "text-white" }: { number: string; label: string; color?: string }) {
  return (
    <div className="flex items-center gap-3 mb-1">
      <div className="w-[2px] h-5 bg-white/20" />
      <span className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
        {number} //
      </span>
      <span className={`font-serif text-lg tracking-normal normal-case ${color}`}>
        {label}
      </span>
    </div>
  );
}
