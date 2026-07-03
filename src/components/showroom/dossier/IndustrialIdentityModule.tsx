"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, Hexagon, Clock, Copy } from "lucide-react";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
};

export function IndustrialIdentityModule({ asset }: Props) {
  const ledgerData = [
    { label: "EXPORT SKU", value: asset.exportSku, isMono: true, copyable: true },
    { label: "PRODUCT FAMILY", value: asset.productFamily, isMono: false },
    { label: "REVISION", value: asset.revision, isMono: true },
    { label: "LAST VERIFIED", value: asset.lastVerified, isMono: false },
    { label: "COUNTRY OF ORIGIN", value: asset.commercial.countryOfOrigin, isMono: false },
    { label: "PASSPORT ID", value: asset.tradePassport.passportId, isMono: true, copyable: true },
  ];

  return (
    <section id="module-01" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="01" label="Industrial Identity" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10">
        {/* Left: The Asset Ledger Grid */}
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7"
        >
          <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light leading-[1.05] tracking-tight mb-2">
            {asset.name}
          </motion.h2>
          <motion.p variants={itemVariants} className="font-sans text-sm tracking-[0.1em] text-zinc-500 uppercase mb-12">
            {asset.subtitle}
          </motion.p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {ledgerData.map((item) => (
              <motion.div key={item.label} variants={itemVariants} className="flex flex-col gap-1.5 group">
                <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium text-zinc-100 ${item.isMono ? "font-mono" : "font-sans"}`}>
                    {item.value}
                  </span>
                  {item.copyable && (
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded">
                      <Copy className="w-3 h-3 text-zinc-400" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: The Trust & Telemetry Stack */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Card 1: Export Readiness Score */}
          <motion.div variants={itemVariants} className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-3">
              Export Readiness Score
            </div>
            <div className="flex items-end gap-3 mb-4">
              <span className="font-mono text-5xl text-emerald-400 font-light leading-none">
                {asset.tradePassport.exportReadyScore}
              </span>
              <span className="font-mono text-sm text-zinc-600 mb-1">/ 100</span>
            </div>
            
            {/* Segmented Track */}
            <div className="flex gap-1 h-2 mb-3">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex-1 h-full bg-white/[0.05] rounded-sm overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: i < (asset.tradePassport.exportReadyScore / 10) ? "100%" : "0%" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`h-full ${i >= 8 ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-emerald-500/50"}`}
                  />
                </div>
              ))}
            </div>
            <p className="font-sans text-[10px] text-zinc-500">Calculated via 42 compliance checks.</p>
          </motion.div>

          {/* Card 2: The Verification Seal */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3 border border-white/[0.05] p-5 bg-white/[0.02] rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] to-transparent pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" as any }}
                  className="absolute inset-0 text-emerald-500/20"
                >
                  <Hexagon className="w-8 h-8" strokeWidth={1} />
                </motion.div>
                <Shield className="w-4 h-4 text-emerald-400 relative z-10" />
              </div>
              <div className="flex flex-col">
                <div className="font-mono text-[9px] tracking-[0.2em] text-emerald-500/70 uppercase">
                  Verified by HindTrade AI
                </div>
                <div className="font-mono text-xs text-zinc-300 font-medium tracking-wide">
                  AGENT EKAYAN v{asset.tradeIntelligence.agentEkayanVersion}
                </div>
              </div>
            </div>
            <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest pl-11">
              (Powered by HindTrade Telemetry)
            </p>
          </motion.div>

          {/* Card 3: Passport Version History */}
          <motion.div variants={itemVariants} className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-xl">
            <div className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-6 flex items-center gap-2">
              <Clock className="w-3 h-3" /> Passport Version History
            </div>
            <div className="relative pl-3 border-l border-white/10 space-y-6">
              {asset.tradePassport.versionHistory.map((v, i) => (
                <div key={v.version} className="relative">
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[17px] top-1.5 w-2 h-2 rounded-full ${i === 0 ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "bg-zinc-600"}`} />
                  
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`font-mono text-xs font-bold ${i === 0 ? "text-emerald-400" : "text-zinc-300"}`}>
                      {v.version}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                      {v.date}
                    </span>
                  </div>
                  <div className="font-sans text-[11px] text-zinc-400 leading-relaxed">
                    {v.changes}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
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
