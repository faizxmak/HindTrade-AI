"use client";
import React from "react";
import { motion } from "framer-motion";
import { ModuleHeader } from "./IndustrialIdentityModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

export function EngineeringSpecsModule({ asset }: Props) {
  const { engineering } = asset;

  return (
    <section id="module-02" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="02" label="Engineering Specifications" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Blueprint visual + primary material */}
        <div className="lg:col-span-1">
          {/* Engineering blueprint grid */}
          <div
            className="h-52 bg-[#111111] border border-white/5 rounded-xl flex items-center justify-center relative overflow-hidden mb-6"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(255,255,255,0.02) 19px, rgba(255,255,255,0.02) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(255,255,255,0.02) 19px, rgba(255,255,255,0.02) 20px)",
            }}
          >
            <div className="absolute top-3 left-4 font-sans text-[10px] tracking-[0.1em] text-white/30 uppercase">
              ENGINEERING DRAFT
            </div>
            <div className="absolute bottom-3 right-4 font-sans text-[10px] tracking-[0.1em] text-white/20 uppercase">
              {asset.exportSku}
            </div>
            {/* Center crosshair */}
            <div className="relative">
              <div className="w-20 h-20 border border-white/10 flex items-center justify-center">
                <div className="w-2 h-2 border border-white/20" />
              </div>
              {/* Dimension lines */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-white/20" />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-px h-3 bg-white/20" />
              <div className="absolute top-1/2 -translate-y-1/2 -left-3 h-px w-3 bg-white/20" />
              <div className="absolute top-1/2 -translate-y-1/2 -right-3 h-px w-3 bg-white/20" />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-[10px] tracking-[0.1em] text-white/40 uppercase">
              {engineering.dimensions.l}×{engineering.dimensions.w}×{engineering.dimensions.h} {engineering.dimensions.unit}
            </div>
          </div>

          {/* Primary material callout */}
          <div className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-2">Primary Material</div>
            <div className="font-sans text-sm text-white font-medium leading-snug">
              {engineering.primaryMaterial}
            </div>
          </div>
        </div>

        {/* Right: Data tables */}
        <div className="lg:col-span-2 space-y-6">
          {/* Physical specs */}
          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">Physical Specifications</div>
            <div className="space-y-0">
              {[
                { label: "WEIGHT", value: `${engineering.weight.value}${engineering.weight.unit}` },
                { label: "DIMENSIONS (L×W×H)", value: `${engineering.dimensions.l}×${engineering.dimensions.w}×${engineering.dimensions.h} ${engineering.dimensions.unit}` },
                { label: "TOLERANCE", value: engineering.tolerance },
              ].map(({ label, value }) => (
                <SpecRow key={label} label={label} value={value} />
              ))}
            </div>
          </div>

          {/* Packaging specs */}
          <div>
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3 mt-8">Packaging & Unit Data</div>
            <div className="space-y-0">
              {[
                { label: "PACKAGING TYPE", value: engineering.packagingType },
                { label: "UNITS PER CARTON", value: `${engineering.unitsPerCarton} units` },
                { label: "CARTON GROSS WEIGHT", value: `${engineering.cartonWeight} kg` },
              ].map(({ label, value }) => (
                <SpecRow key={label} label={label} value={value} />
              ))}
            </div>
          </div>

          {/* Secondary materials */}
          {engineering.secondaryMaterials.length > 0 && (
            <div className="mt-8">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">Material Composition</div>
              <div className="grid grid-cols-1 gap-0">
                {engineering.secondaryMaterials.map((mat, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 border-b border-zinc-800/50">
                    <div className="w-1.5 h-1.5 bg-white/20 shrink-0" />
                    <span className="font-sans text-sm text-white">{mat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manufacturing process */}
          <div className="mt-8">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">Manufacturing Process</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
              {engineering.manufacturingProcess.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 py-3 border-b border-zinc-800/50"
                >
                  <span className="font-sans text-[10px] text-zinc-600 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-sans text-sm text-white font-medium leading-snug">{step}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-zinc-800/50">
      <span className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase">{label}</span>
      <span className="font-sans text-sm text-zinc-300 text-right">{value}</span>
    </div>
  );
}

export function VerifiedBadge() {
  return (
    <div className="mt-8 flex items-center gap-2 font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
      <div className="w-3 h-3 border border-white/20 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-white/40" />
      </div>
      Verified by HindTrade AI · Data immutable
    </div>
  );
}
