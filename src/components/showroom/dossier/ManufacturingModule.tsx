"use client";
import React from "react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

const CAPABILITY_STYLES: Record<string, string> = {
  OEM: "border-white/20 text-white bg-white/[0.04]",
  ODM: "border-white/20 text-white bg-white/[0.04]",
  PrivateLabel: "border-white/20 text-white bg-white/[0.04]",
};

export function ManufacturingModule({ asset }: Props) {
  const { manufacturing: mfg } = asset;

  return (
    <section id="module-04" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="04" label="Manufacturing Capability" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Capacity */}
        <div className="space-y-5">
          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-4">Production Capacity</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/[0.06] bg-white/[0.02] p-5 rounded-xl">
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-2">Monthly</div>
                <div className="font-serif text-3xl text-white font-light">
                  {(mfg.monthlyCapacityUnits / 1000).toFixed(0)}K
                </div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mt-1">Units / Month</div>
              </div>
              <div className="border border-white/[0.06] bg-white/[0.02] p-5 rounded-xl">
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-2">Annual</div>
                <div className="font-serif text-3xl text-white font-light">
                  {(mfg.annualCapacityUnits / 1000).toFixed(0)}K
                </div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mt-1">Units / Year</div>
              </div>
            </div>
          </div>

          {/* Lead times */}
          <div className="border border-white/[0.06] p-6 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-5">Lead Time SLA</div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-2">Standard Order</div>
                <div className="font-serif text-4xl text-white font-light leading-none">{mfg.leadTimeDays.standard}</div>
                <div className="font-sans text-[10px] text-zinc-500 mt-1 uppercase">Days</div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-2">Rush / Priority</div>
                <div className="font-serif text-4xl text-white font-light leading-none">{mfg.leadTimeDays.rush}</div>
                <div className="font-sans text-[10px] text-zinc-500 mt-1 uppercase">Days</div>
              </div>
            </div>
          </div>

          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">Factory Node</div>
            <div className="flex items-center gap-3 border border-white/[0.06] px-5 py-4 rounded-xl">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="font-sans text-sm text-white font-bold uppercase tracking-wide">{mfg.factoryNode}</span>
              <span className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] ml-auto">Active Node</span>
            </div>
          </div>
        </div>

        {/* Capabilities + customization */}
        <div className="space-y-6">
          {/* OEM/ODM/PL badges */}
          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-4">Manufacturing Modes</div>
            <div className="flex gap-3 flex-wrap">
              {mfg.capabilities.map((cap) => (
                <div
                  key={cap}
                  className={`px-5 py-3 border font-sans text-xs font-bold uppercase tracking-wide rounded-lg ${CAPABILITY_STYLES[cap] ?? "border-white/10 text-zinc-400"}`}
                >
                  {cap === "PrivateLabel" ? "Private Label" : cap}
                </div>
              ))}
            </div>
          </div>

          {/* Customization options */}
          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-4">Customization Options</div>
            <div className="grid grid-cols-1 gap-0">
              {mfg.customizationOptions.map((opt, i) => (
                <div key={i} className="flex items-center gap-3 py-3.5 border-b border-white/[0.04]">
                  <div className="w-1.5 h-1.5 bg-white/30 shrink-0" />
                  <span className="font-sans text-sm text-zinc-300">{opt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Intent signals */}
          <div className="border border-white/[0.06] bg-white/[0.02] p-5 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3">Buyer Modes Supported</div>
            <div className="space-y-2">
              {[
                { mode: "OEM", desc: "Manufacture to your exact specifications & drawings" },
                { mode: "ODM", desc: "Design adaptation with Himrock R&D co-development" },
                { mode: "Private Label", desc: "Full re-branding, labelling, and packaging customization" },
              ].map(({ mode, desc }) => (
                <div key={mode} className="flex gap-3 py-2 border-b border-white/[0.03] last:border-0">
                  <span className="font-sans text-sm text-white font-bold shrink-0 w-20">{mode}</span>
                  <span className="font-sans text-sm text-zinc-400">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
