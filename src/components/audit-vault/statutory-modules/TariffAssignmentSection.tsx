import React from "react";
import { Scale, CheckCircle } from "lucide-react";

interface Props {
  hsnCode: string;
}

export function TariffAssignmentSection({ hsnCode }: Props) {
  return (
    <section className="bg-zinc-950/20 border border-zinc-900 p-6 md:p-8 relative group shadow-xl">
      <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#DEFF9A]"></div>
      <h2 className="text-xl font-serif tracking-tight leading-snug text-[#F9F6EE] uppercase mb-6 flex items-center gap-2">
        <Scale className="w-5 h-5 text-[#DEFF9A]" />
        ARTICLE I - TARIFF LINE ASSIGNMENT
      </h2>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
        <div className="w-full">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 border-l-4 border-l-[#DEFF9A] p-6 md:p-8 mb-4 shadow-[0_0_20px_rgba(222,255,154,0.05)]">
            <div className="text-5xl md:text-7xl font-serif tracking-tight leading-none text-[#F9F6EE] select-all">
              {hsnCode}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[8px] font-sans tracking-[0.15em] font-bold px-2 py-1 uppercase">
              <CheckCircle className="w-3 h-3" />
              VERIFIED
            </span>
            <span className="inline-flex items-center gap-1 bg-zinc-900/60 border border-zinc-700/50 text-zinc-300 text-[8px] font-sans tracking-[0.15em] font-medium px-2 py-1 uppercase">
              LEGALLY ANCHORED
            </span>
            <span className="inline-flex items-center gap-1 bg-zinc-900/60 border border-zinc-700/50 text-zinc-300 text-[8px] font-sans tracking-[0.15em] font-medium px-2 py-1 uppercase">
              GRI SEQUENCE CONFIRMED
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <span className="text-[9px] font-sans tracking-[0.2em] font-bold bg-[#D4CAA3]/10 text-[#D4CAA3] border border-[#D4CAA3]/30 px-3 py-1.5 uppercase">
            GRI 1
          </span>
          <span className="text-[9px] font-sans tracking-[0.2em] font-bold bg-zinc-900 text-zinc-400 border border-zinc-800 px-3 py-1.5 uppercase">
            GRI 6
          </span>
        </div>
      </div>
    </section>
  );
}
