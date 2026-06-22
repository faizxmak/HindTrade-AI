import React from "react";

interface PhilosophyNarrativeProps {
  name: string;
  dealsIn: string;
  established: string | number;
}

export function PhilosophyNarrative({
  name,
  dealsIn,
  established,
}: PhilosophyNarrativeProps) {
  const story1 = `${name || "Our firm"} operates within the ${dealsIn || "manufacturing"} sector. We are committed to maintaining stringent international procurement standards and full compliance.`;
  const story2 = `Established in ${established || "our founding year"}, our manufacturing journey from raw material to export-ready product is fully traceable, ensuring every shipment meets customs requirements.`;
  const tagline = "Trade is trust. Trust is traceability. — HindTrade Sovereign Protocol";

  return (
    <>
      <p className="text-sm font-sans text-zinc-400 font-light leading-relaxed mb-4">
        {story1}
      </p>

      <p className="text-sm font-sans text-zinc-400 font-light leading-relaxed">
        {story2}
      </p>

      <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-3">
        <div className="w-8 h-8 bg-[#D4CAA3]/10 border border-[#D4CAA3]/20 flex items-center justify-center shrink-0">
          <span className="text-[#D4CAA3] font-serif text-lg">&ldquo;</span>
        </div>
        <p className="text-[11px] font-sans text-zinc-500 italic">
          {tagline}
        </p>
      </div>
    </>
  );
}
