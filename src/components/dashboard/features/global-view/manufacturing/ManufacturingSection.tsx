"use client";

import React from "react";
import { useProductStore } from "@/lib/store";
import { PhilosophyNarrative } from "./PhilosophyNarrative";
import { EditableQuote } from "./EditableQuote";
import { FactoryTerminal } from "./FactoryTerminal";
import { TrustBadgesRow } from "./TrustBadgesRow";

export function ManufacturingSection() {
  const { firmDetails } = useProductStore();

  return (
    <section className="py-16 px-8 md:px-12 bg-[#0A0A0A] break-inside-avoid border border-white/5 rounded-xl overflow-hidden">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-3">
        <div>
          <span className="text-[9px] font-mono tracking-[0.3em] text-[#D4CAA3] uppercase font-bold mb-2 block">
            Institutional Overview
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#F9F6EE] tracking-tight">
            Manufacturing Philosophy
          </h2>
        </div>
        <span className="text-[9px] font-mono tracking-widest text-zinc-700 uppercase">
          Profile Version: 2.1
        </span>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Story (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-[#0D0D0D] border border-white/[0.06] p-8 relative overflow-hidden h-full">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#D4CAA3]/30 via-transparent to-transparent" />
            
            {/* Hero quote */}
            <EditableQuote />

            {/* Story paragraphs and tagline */}
            <PhilosophyNarrative
              name={firmDetails?.name || "The Entity"}
              dealsIn={firmDetails?.deals_in || "manufacturing"}
              established={firmDetails?.established || "our founding year"}
            />
          </div>
        </div>

        {/* Right: Factory Stats Terminal (2 cols) */}
        <div className="lg:col-span-2">
          <FactoryTerminal />
        </div>
      </div>

      {/* Trust Badges */}
      <TrustBadgesRow />
    </section>
  );
}
