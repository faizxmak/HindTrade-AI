import React from "react";
import { Percent } from "lucide-react";

export function CommercialLiabilitiesPanel() {
  return (
    <section className="bg-[#000000] border border-zinc-900 p-6 md:p-8 relative shadow-xl">
      <div className="absolute top-0 left-0 w-12 h-[2px] bg-zinc-800"></div>
      <h2 className="text-[11px] font-sans tracking-[0.3em] text-zinc-400 uppercase font-bold mb-6 flex items-center gap-2">
        <Percent className="w-4 h-4" />
        COMMERCIAL LIABILITIES
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border border-zinc-900 bg-zinc-950/40 p-4 text-center">
          <div className="text-[8px] font-sans tracking-[0.25em] text-zinc-600 uppercase mb-1 font-bold">
            GST RATE
          </div>
          <div className="text-xl md:text-2xl font-sans font-light text-[#F9F6EE] tracking-widest">
            18%
          </div>
        </div>
        <div className="border border-zinc-900 bg-zinc-950/40 p-4 text-center">
          <div className="text-[8px] font-sans tracking-[0.25em] text-zinc-600 uppercase mb-1 font-bold">
            BCD RATE
          </div>
          <div className="text-xl md:text-2xl font-sans font-light text-[#F9F6EE] tracking-widest">
            10%
          </div>
        </div>
        <div className="border border-zinc-900 bg-zinc-950/40 p-4 text-center">
          <div className="text-[8px] font-sans tracking-[0.25em] text-zinc-600 uppercase mb-1 font-bold">
            RODTEP INCENTIVE
          </div>
          <div className="text-xl md:text-2xl font-sans font-light text-[#D4CAA3] tracking-widest">
            3.5%
          </div>
        </div>
      </div>
    </section>
  );
}
