import React from "react";

interface StatusCardsProps {
  iecStatus: string;
  identityAnchored: boolean;
  moq: string;
  verifiedDocsCount: number;
  totalDocsCount: number;
}

export function StatusCards({
  iecStatus,
  identityAnchored,
  moq,
  verifiedDocsCount,
  totalDocsCount,
}: StatusCardsProps) {
  return (
    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* 1. IEC STATUS */}
      <div className="flex flex-col border-l border-white/5 pl-6">
        <h4 className="font-serif text-xs font-bold tracking-wider text-white uppercase mb-4">
          IEC REGISTRY STATUS
        </h4>
        <div className="mb-4">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-medium text-[#D4CAA3] px-3 py-1.5 border border-white/5 bg-white/[0.02]">
            {iecStatus}
          </span>
        </div>
        <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
          Dynamic node confirmation tracking active commercial shipping authorization code directly linked to Indian custom databases.
        </p>
      </div>

      {/* 2. IDENTITY ANCHOR STATUS */}
      <div className="flex flex-col border-l border-white/5 pl-6">
        <h4 className="font-serif text-xs font-bold tracking-wider text-white uppercase mb-4">
          SOVEREIGN IDENTITY RECORD
        </h4>
        <div className="mb-4">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-medium text-[#22D3EE] px-3 py-1.5 border border-[#22D3EE]/20 bg-[#22D3EE]/5 shadow-[0_0_10px_rgba(34,211,238,0.05)]">
            {identityAnchored ? "SECURED SIGNATURE" : "PROVISIONAL"}
          </span>
        </div>
        <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
          Cryptographic identity registration validated against domestic corporate registries to guard against cross-border transaction risks.
        </p>
      </div>

      {/* 3. PRODUCTION BASICS & AVAILABILITY */}
      <div className="flex flex-col border-l border-white/5 pl-6">
        <h4 className="font-serif text-xs font-bold tracking-wider text-white uppercase mb-4">
          OPERATIONAL BASELINES
        </h4>
        <div className="mb-4">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-medium text-zinc-400 px-3 py-1.5 border border-white/5 bg-white/[0.02]">
            MOQ: {moq}
          </span>
        </div>
        <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
          Minimum order thresholds calibrated natively to support raw material allocation queues, customs clearance protocols, and sustained batch quality.
        </p>
      </div>

      {/* 4. COMPLIANCE MATRIX */}
      <div className="flex flex-col border-l border-white/5 pl-6">
        <h4 className="font-serif text-xs font-bold tracking-wider text-white uppercase mb-4">
          AUDIT INDEX LOGS
        </h4>
        <div className="mb-4">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-medium text-[#DEFF9A] px-3 py-1.5 border border-[#DEFF9A]/20 bg-[#DEFF9A]/5">
            {verifiedDocsCount}/{totalDocsCount} DOCUMENTS VERIFIED
          </span>
        </div>
        <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
          Full verification status achieved across core tax records, export licenses, and manufacturing asset profiles under manual platform review.
        </p>
      </div>
    </div>
  );
}
