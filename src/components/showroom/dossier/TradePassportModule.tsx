"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Download, Clock, Cpu, Fingerprint } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import { useExportPDF } from "@/hooks/useExportPDF";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

// CountUp Hook for Export Readiness Score
function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing out curve
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(end * easeOutQuart));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
}

export function TradePassportModule({ asset }: Props) {
  const { tradePassport: tp } = asset;
  const currentScore = useCountUp(tp.exportReadyScore, 2500);
  const { generateAndDownloadPDF, isGenerating } = useExportPDF();

  return (
    <section id="module-08" className="py-16 border-b border-white/[0.05] relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="08" label="Trade Passport" color="text-[#D4CAA3]" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left: The Digital Passport Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" as any }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6"
        >
          {/* Sovereign Trade Document Anchor */}
          <div className="relative border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-gradient-to-br from-[#0d0b07] to-[#090909] backdrop-blur-sm p-8 overflow-hidden rounded-xl group hover:border-[#D4CAA3]/20 transition-colors">
            
            {/* Corner marks */}
            {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-4 h-4 border-white/10 ${
                  i === 0 ? "border-t border-l" : i === 1 ? "border-t border-r" : i === 2 ? "border-b border-l" : "border-b border-r"
                }`}
              />
            ))}
            
            {/* Background Watermark/Seal */}
            <div className="absolute -right-20 -bottom-20 opacity-[0.03] pointer-events-none group-hover:opacity-5 transition-opacity">
              <Shield className="w-96 h-96 text-white" strokeWidth={0.5} />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between mb-8 relative z-10">
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Republic of India</div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-400 uppercase">HindTrade AI · Sovereign Trade Document</div>
              </div>
              <Fingerprint className="w-8 h-8 text-[#D4CAA3]/40" strokeWidth={1} />
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8 relative z-10">
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Passport ID</div>
                <div className="font-mono text-sm text-white font-bold tracking-widest">{tp.passportId}</div>
              </div>
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Trade Asset</div>
                <div className="font-serif text-xl text-white font-light uppercase tracking-wide truncate">{asset.name}</div>
                <div className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">{asset.exportSku}</div>
              </div>
            </div>

            {/* Export Readiness Score - Dynamic Gauge */}
            <div className="mb-8 relative z-10 bg-white/[0.02] border border-white/[0.05] rounded-lg p-5">
              <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-4 flex items-center justify-between">
                <span>Export Readiness Score</span>
                <span className="text-[#DEFF9A] flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#DEFF9A] animate-pulse"/> Live Telemetry</span>
              </div>
              <div className="flex items-end gap-3 mb-4">
                <span className="font-serif text-5xl text-[#DEFF9A] font-light leading-none tracking-tight">{currentScore}</span>
                <span className="font-mono text-sm text-zinc-500 mb-1">/ 100</span>
              </div>
              {/* Linear Gauge */}
              <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/[0.05]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tp.exportReadyScore}%` }}
                  transition={{ duration: 2.5, ease: "easeOut" as any }}
                  className="h-full bg-gradient-to-r from-[#D4CAA3] to-[#DEFF9A] shadow-[0_0_10px_rgba(222,255,154,0.3)] relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)' }} />
                </motion.div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/[0.05] relative z-10">
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Issued</div>
                <div className="font-mono text-xs text-zinc-300">{tp.issueDate}</div>
              </div>
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Validity</div>
                <div className="font-mono text-xs text-zinc-300">{tp.validityMonths} Months</div>
              </div>
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">AI Generated</div>
                <div className="font-mono text-xs text-[#22D3EE]">{tp.aiGenerated ? "VERIFIED" : "NO"}</div>
              </div>
            </div>

            {/* Machine-readable strip at bottom */}
            <div className="mt-8 pt-4 border-t border-white/[0.05] relative z-10">
              <div className="font-mono text-[10px] tracking-[0.1em] text-zinc-600 break-all leading-relaxed">
                P&lt;IND{tp.passportId.replace(/-/g, "")}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br/>
                HINDTRADE&lt;&lt;AI&lt;&lt;VERIFIED&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
              </div>
            </div>
          </div>

          {/* Secure Download Button CTA */}
          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => generateAndDownloadPDF(asset as any)}
            disabled={isGenerating}
            className={`w-full flex items-center justify-between border border-white/10 bg-white/[0.02] transition-all rounded-lg px-6 py-4 group ${
              isGenerating ? "opacity-70 cursor-not-allowed" : "hover:bg-white/[0.04] hover:border-[#D4CAA3]/30 cursor-pointer"
            }`}
          >
            <div className="text-left">
              <div className="font-sans text-xs tracking-widest text-zinc-300 uppercase mb-1">
                {isGenerating ? "GENERATING ENCRYPTED DOSSIER..." : "PDF Trade Passport"}
              </div>
              <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
                {isGenerating ? "Please wait..." : "Download full encrypted dossier"}
              </div>
            </div>
            <div className="w-10 h-10 rounded border border-[#D4CAA3]/20 bg-[#D4CAA3]/10 flex items-center justify-center group-hover:bg-[#D4CAA3]/20 transition-colors">
              {isGenerating ? (
                <div className="w-4 h-4 border-2 border-[#D4CAA3]/30 border-t-[#D4CAA3] rounded-full animate-spin" />
              ) : (
                <Download className="w-4 h-4 text-[#D4CAA3]" />
              )}
            </div>
          </motion.button>
        </motion.div>

        {/* Right: Version history & Console */}
        <div className="flex flex-col gap-10">
          
          {/* Immutable Ledger Aesthetic */}
          <div>
            <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-zinc-400" /> 
              Immutable Ledger (Revision History)
            </div>
            
            <div className="relative pl-6">
              {/* Vertical line */}
              <div className="absolute top-2 bottom-2 left-[5px] w-px bg-zinc-800" />
              
              <div className="space-y-6">
                {tp.versionHistory.map((v, i) => (
                  <motion.div
                    key={v.version}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.5, ease: "easeOut" as any }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Node circle */}
                    <div className="absolute -left-[26px] top-[6px] w-3 h-3 rounded-full bg-zinc-950 border-2 border-zinc-700 z-10" />
                    
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-zinc-300">[{v.date}]</span>
                        <span className="font-mono text-[10px] text-zinc-400 border border-white/10 bg-white/5 px-2 py-0.5 rounded uppercase tracking-widest">
                          {v.version}
                        </span>
                      </div>
                      <div className="font-mono text-xs text-zinc-400 leading-relaxed mt-1">
                        &gt; EVENT: {v.changes}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Generation Protocol (Security Console) */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-auto border border-[#22D3EE]/20 bg-black p-5 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.02)] relative overflow-hidden group"
          >
            {/* Scan line effect */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(34,211,238,0.02)_50%)] bg-[length:100%_4px] pointer-events-none" />
            
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#22D3EE] uppercase mb-4">
              <Cpu className="w-3.5 h-3.5" /> 
              System Console // Ekayan AI 
            </div>
            
            <div className="font-mono text-[10px] text-zinc-500 leading-relaxed uppercase tracking-widest space-y-2">
              <p>
                <span className="text-[#22D3EE]/50">&gt;</span> THIS TRADE PASSPORT WAS GENERATED BY AGENT EKAYAN V{asset.tradeIntelligence.agentEkayanVersion.replace("v", "")}.
              </p>
              <p>
                <span className="text-[#22D3EE]/50">&gt;</span> COMPILED USING REAL-TIME COMPLIANCE DATA, HSN CLASSIFICATION, AND MANUFACTURING TELEMETRY FROM THE HINDTRADE VERIFIED PRODUCTION NETWORK.
              </p>
              <p className="text-[#22D3EE]/80 animate-pulse mt-2">
                _ STATUS: ENCRYPTED & VERIFIED
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
