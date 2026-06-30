"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Shield, AlertTriangle, Package, BarChart2, Truck, DollarSign, CheckCircle2 } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const RISK_COLORS = {
  low: { text: "text-[#DEFF9A]", border: "border-[#DEFF9A]/20", bg: "bg-[#DEFF9A]/[0.05]" },
  medium: { text: "text-amber-400", border: "border-amber-400/20", bg: "bg-amber-400/[0.05]" },
  high: { text: "text-red-400", border: "border-red-400/20", bg: "bg-red-400/[0.05]" },
};

type AgentStatus = "live" | "syncing" | "offline";

const AGENT_STATUS_STYLES: Record<AgentStatus, { dot: string; text: string; label: string }> = {
  live: { dot: "bg-[#DEFF9A]", text: "text-[#DEFF9A]", label: "LIVE" },
  syncing: { dot: "bg-amber-400 animate-pulse", text: "text-amber-400", label: "SYNCING" },
  offline: { dot: "bg-red-500", text: "text-red-400", label: "OFFLINE" },
};

// Simulates the "live" boot sequence for demo appeal
function useAgentBoot(initialStatus: AgentStatus) {
  const [status, setStatus] = useState<AgentStatus>("syncing");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus(initialStatus);
    }, 1200 + Math.random() * 800);
    return () => clearTimeout(timer);
  }, [initialStatus]);

  return status;
}

function AgentCard({
  icon,
  name,
  status: initialStatus,
  children,
}: {
  icon: React.ReactNode;
  name: string;
  status: AgentStatus;
  children: React.ReactNode;
}) {
  const status = useAgentBoot(initialStatus);
  const s = AGENT_STATUS_STYLES[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-white/[0.07] bg-white/[0.01] p-5 relative overflow-hidden group hover:border-white/10 transition-colors"
    >
      {/* Subtle top glow on hover */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/0 to-transparent group-hover:via-white/30 transition-all duration-500" />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="text-zinc-400">{icon}</div>
          <span className="font-sans text-sm text-zinc-300 uppercase tracking-widest">{name}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
          <span className={`font-sans text-[10px] ${s.text} uppercase tracking-widest`}>{s.label}</span>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function ConfidenceMeter({ value, color = "#D4CAA3" }: { value: number; color?: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">Confidence</span>
        <span className="font-sans text-[10px]" style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.04]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" as any }}
          className="h-full"
          style={{ backgroundColor: color + "80" }}
        />
      </div>
    </div>
  );
}

export function AILayerModule({ asset }: Props) {
  const { aiLayer } = asset;
  const risk = RISK_COLORS[aiLayer.riskAgent.overallRisk];

  return (
    <section id="module-10" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="10" label="AI Trade & Risk Analysis" color="text-[#22D3EE]" />

      <div className="mt-6 mb-8 border border-white/[0.05] bg-white/[0.02] px-5 py-4">
        <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-400 uppercase mb-1">
          Agent Ekayan {asset.tradeIntelligence.agentEkayanVersion} · Multi-Agent Trade Intelligence Network
        </div>
        <div className="font-sans text-xs text-zinc-500 font-light">
          Six specialized agents continuously monitor this trade asset. Status updates reflect last telemetry cycle.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Inventory Agent */}
        <AgentCard icon={<Package className="w-4 h-4" />} name="Inventory Agent" status={aiLayer.inventoryAgent.status}>
          <div className="space-y-2">
            <div className="flex justify-between py-1.5 border-b border-white/[0.04]">
              <span className="font-sans text-[10px] text-zinc-600 uppercase">Last Sync</span>
              <span className="font-sans text-sm text-zinc-300">
                {new Date(aiLayer.inventoryAgent.lastSync).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })} IST
              </span>
            </div>
            <ConfidenceMeter value={98} color="#DEFF9A" />
          </div>
        </AgentCard>

        {/* HSN Agent */}
        <AgentCard icon={<BarChart2 className="w-4 h-4" />} name="HSN Classification Agent" status="live">
          <div className="space-y-2">
            <ConfidenceMeter value={aiLayer.hsnAgent.confidence} color="#D4CAA3" />
            <div className="mt-2">
              <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest mb-1.5">Rules Applied</div>
              <div className="flex flex-wrap gap-1">
                {aiLayer.hsnAgent.rulesApplied.map((rule) => (
                  <span key={rule} className="font-sans text-[10px] px-1.5 py-0.5 border border-white/10 text-zinc-400 uppercase">
                    {rule}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              {aiLayer.hsnAgent.flagged
                ? <AlertTriangle className="w-3 h-3 text-amber-400" />
                : <CheckCircle2 className="w-3 h-3 text-[#DEFF9A]" />}
              <span className={`font-sans text-[10px] uppercase ${aiLayer.hsnAgent.flagged ? "text-amber-400" : "text-[#DEFF9A]"}`}>
                {aiLayer.hsnAgent.flagged ? "Review Flagged" : "No Flags"}
              </span>
            </div>
          </div>
        </AgentCard>

        {/* Compliance Agent */}
        <AgentCard icon={<Shield className="w-4 h-4" />} name="Compliance Agent" status="live">
          <div className="space-y-2">
            <ConfidenceMeter value={aiLayer.complianceAgent.score} color="#DEFF9A" />
            <div className="flex items-center gap-1.5 mt-1">
              {aiLayer.complianceAgent.flagged
                ? <AlertTriangle className="w-3 h-3 text-red-400" />
                : <CheckCircle2 className="w-3 h-3 text-[#DEFF9A]" />}
              <span className={`font-sans text-[10px] uppercase ${aiLayer.complianceAgent.flagged ? "text-red-400" : "text-[#DEFF9A]"}`}>
                {aiLayer.complianceAgent.flagged ? `${aiLayer.complianceAgent.issues.length} Issues` : "All Clear"}
              </span>
            </div>
          </div>
        </AgentCard>

        {/* Risk Agent */}
        <AgentCard icon={<AlertTriangle className="w-4 h-4" />} name="Risk Assessment Agent" status="live">
          <div>
            <div className={`inline-block px-3 py-1.5 border font-sans text-xs font-bold uppercase tracking-widest mb-3 ${risk.border} ${risk.bg} ${risk.text}`}>
              {aiLayer.riskAgent.overallRisk.toUpperCase()} RISK
            </div>
            <div className="space-y-1">
              {aiLayer.riskAgent.signals.slice(0, 3).map((signal, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#DEFF9A]/50 shrink-0 mt-0.5" />
                  <span className="font-sans text-[10px] text-zinc-500 font-light leading-snug">{signal}</span>
                </div>
              ))}
            </div>
          </div>
        </AgentCard>

        {/* Logistics Agent */}
        <AgentCard icon={<Truck className="w-4 h-4" />} name="Logistics Agent" status="live">
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className={`w-3 h-3 ${aiLayer.logisticsAgent.routeOptimized ? "text-[#DEFF9A]" : "text-zinc-700"}`} />
              <span className={`font-sans text-[10px] uppercase tracking-widest ${aiLayer.logisticsAgent.routeOptimized ? "text-[#DEFF9A]" : "text-zinc-600"}`}>
                {aiLayer.logisticsAgent.routeOptimized ? "Route Optimized" : "Optimization Pending"}
              </span>
            </div>
            <div className="font-sans text-[10px] text-zinc-500 font-light leading-snug">
              {aiLayer.logisticsAgent.savings}
            </div>
          </div>
        </AgentCard>

        {/* Commercial Agent */}
        <AgentCard icon={<DollarSign className="w-4 h-4" />} name="Commercial Agent" status="live">
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className={`w-3 h-3 ${aiLayer.commercialAgent.pricingValidated ? "text-[#DEFF9A]" : "text-zinc-700"}`} />
              <span className={`font-sans text-[10px] uppercase tracking-widest ${aiLayer.commercialAgent.pricingValidated ? "text-[#DEFF9A]" : "text-zinc-600"}`}>
                {aiLayer.commercialAgent.pricingValidated ? "Price Validated" : "Review Required"}
              </span>
            </div>
            <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">Market Deviation</div>
            <div className="font-sans text-[10px] text-zinc-500 font-light">{aiLayer.commercialAgent.marketRateDeviation}</div>
          </div>
        </AgentCard>
      </div>

      <VerifiedBadge />
    </section>
  );
}
