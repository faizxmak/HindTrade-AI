"use client";
import React from "react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

export function CommercialTermsModule({ asset }: Props) {
  const { commercial: com } = asset;

  return (
    <section id="module-06" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="06" label="Commercial Terms" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left column */}
        <div className="space-y-6">
          {/* MOQ */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">Minimum Order Quantity</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="font-serif text-5xl text-white font-light leading-none">
                {com.moq.toLocaleString()}
              </span>
              <span className="font-sans text-sm text-zinc-400 mb-1">{com.moqUnit}</span>
            </div>
            <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-[0.1em]">Minimum qualifying order</div>
          </div>

          {/* Price indication */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-2">Price Indication</div>
            <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em] mb-3">(Indicative — FOB India)</div>
            <div className="font-serif text-3xl text-white font-light">
              {com.priceIndication.currency} {com.priceIndication.range[0]}–{com.priceIndication.range[1]}
            </div>
            <div className="font-sans text-[10px] text-zinc-500 mt-2 uppercase tracking-[0.1em]">
              {com.priceIndication.unit}
            </div>
          </div>

          {/* Sample policy */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Sample Policy</div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-sans text-[10px] text-zinc-500 uppercase">Samples Available</span>
                <span className={`font-sans text-sm font-bold ${com.samplePolicy.available ? "text-emerald-400" : "text-red-400"}`}>
                  {com.samplePolicy.available ? "YES" : "NO"}
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-white/[0.04] pt-4">
                <span className="font-sans text-[10px] text-zinc-500 uppercase">Sample Cost</span>
                <span className="font-sans text-sm text-white">{com.samplePolicy.cost}</span>
              </div>
              <div className="flex justify-between items-center border-t border-white/[0.04] pt-4">
                <span className="font-sans text-[10px] text-zinc-500 uppercase">Sample Lead Time</span>
                <span className="font-sans text-sm text-white">{com.samplePolicy.leadDays} Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Payment terms */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Payment Terms</div>
            <div className="space-y-0">
              {com.paymentTerms.map((term, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-zinc-800/50 last:border-0">
                  <span className="font-sans text-[10px] text-zinc-600 w-5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-sans text-sm text-white">{term}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Incoterms */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Available Incoterms</div>
            <div className="flex flex-wrap gap-2">
              {com.incoterms.map((term) => (
                <span
                  key={term}
                  className="font-sans text-xs px-3 py-1.5 border border-white/10 text-zinc-300 uppercase tracking-wide rounded"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>

          {/* Escrow model */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-3">Escrow / Trade Security Model</div>
            <div className="font-sans text-sm text-white leading-relaxed">
              {com.escrowModel}
            </div>
          </div>

          {/* Origin */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl px-6 py-4 flex items-center justify-between">
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-1">Country of Origin</div>
              <div className="font-sans text-sm text-white font-bold uppercase tracking-wide">{com.countryOfOrigin}</div>
            </div>
            <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">ITC-HS 2022 Certified</div>
          </div>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
