"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, Factory, Users } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

export function ManufacturerCapabilityModule({ asset }: Props) {
  const { manufacturerCapability: mc } = asset;

  const metrics = [
    { label: "Years in Operation", value: mc.yearsInOperation, suffix: "Yrs", color: "text-white" },
    { label: "Machine Count", value: mc.machineCount, suffix: "+", color: "text-[#22D3EE]" },
    { label: "Skilled Workers", value: mc.workerCount, suffix: "+", color: "text-white" },
    { label: "Factory Area", value: (mc.factoryAreaSqft / 1000).toFixed(0) + "K", suffix: "sq.ft", color: "text-[#D4CAA3]" },
  ];

  return (
    <section id="module-09" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="09" label="Manufacturer Capability" color="text-zinc-400" />

      <div className="mt-10">
        {/* Partner identity — NOT a hero, a verified partner card */}
        <div className="border border-white/[0.07] bg-white/[0.01] p-6 mb-8 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 border border-white/10 flex items-center justify-center bg-black">
              <Factory className="w-6 h-6 text-[#D4CAA3]/50" />
            </div>
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-1">Verified Manufacturing Partner</div>
              <div className="font-serif text-2xl text-white font-light">{mc.partnerName}</div>
              <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest mt-0.5">{mc.partnerId}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 md:ml-auto">
            <div className={`flex items-center gap-2 px-4 py-2.5 border ${mc.verified ? "border-[#DEFF9A]/20 bg-[#DEFF9A]/[0.04]" : "border-red-500/20 bg-red-500/[0.04]"}`}>
              <Shield className={`w-3.5 h-3.5 ${mc.verified ? "text-[#DEFF9A]" : "text-red-400"}`} />
              <span className={`font-sans text-sm font-bold uppercase tracking-widest ${mc.verified ? "text-[#DEFF9A]" : "text-red-400"}`}>
                {mc.verified ? "HindTrade AI Verified" : "Unverified"}
              </span>
            </div>
          </div>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {metrics.map(({ label, value, suffix, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="border border-white/[0.06] bg-white/[0.01] p-5"
            >
              <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-3">{label}</div>
              <div className={`font-serif text-4xl font-light leading-none ${color}`}>
                {typeof value === "number" ? value.toLocaleString() : value}
                <span className="font-sans text-xs text-zinc-600 ml-1">{suffix}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two-column: certifications + quality yield */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-white/[0.06] p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-4">Factory Certifications</div>
            <div className="space-y-2">
              {mc.certifications.map((cert, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/[0.04] last:border-0">
                  <div className="w-1.5 h-1.5 bg-[#D4CAA3]/50 shrink-0" />
                  <span className="font-sans text-sm text-zinc-300 uppercase tracking-wide">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-white/[0.06] p-6">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">Quality Yield Rate</div>
              <div className="font-serif text-4xl text-[#DEFF9A] font-light mb-2">{mc.qualityYield}</div>
              <div className="h-1.5 bg-white/[0.04]">
                <div
                  className="h-full bg-[#DEFF9A]/60"
                  style={{ width: mc.qualityYield }}
                />
              </div>
            </div>

            <div className="border border-white/[0.06] p-5">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">Verification Details</div>
              <div className="space-y-2">
                <div className="flex justify-between py-1.5 border-b border-white/[0.04]">
                  <span className="font-sans text-[10px] text-zinc-600 uppercase">Last Verified</span>
                  <span className="font-sans text-sm text-zinc-300">{mc.verificationDate}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="font-sans text-[10px] text-zinc-600 uppercase">HindTrade Data Source</span>
                  <span className={`font-sans text-sm ${mc.himrockExportsData ? "text-[#D4CAA3]" : "text-zinc-600"}`}>
                    {mc.himrockExportsData ? "Active Pipeline" : "External"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
