"use client";

import React from "react";
import { AlertTriangle, UserCheck, Gavel } from "lucide-react";

interface Heading {
  code: string;
  description: string;
}

interface ConflictResolutionPanelProps {
  complianceGaps: string[];
  competingHeadings: Heading[];
  showFallbackHeadings: boolean;
  description: string;
  reviewRequested: boolean;
  setReviewRequested: (val: boolean) => void;
}

export function ConflictResolutionPanel({
  complianceGaps,
  competingHeadings,
  showFallbackHeadings,
  description,
  reviewRequested,
  setReviewRequested,
}: ConflictResolutionPanelProps) {
  return (
    <div className="w-full max-w-4xl mx-auto mt-4 border border-[#CC4444]/30 bg-zinc-950/10 p-6 md:p-10 shadow-[0_20px_60px_rgba(204,68,68,0.05)] relative">
      <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#CC4444]"></div>
      
      <h2 className="text-[11px] font-sans tracking-[0.3em] text-[#CC4444] uppercase font-bold mb-8 flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 animate-pulse" />
        ARTICLE IV - CONFLICT RESOLUTION
      </h2>

      <div className="mb-10">
        <h3 className="text-xl md:text-2xl font-sans tracking-[0.15em] font-light text-[#F9F6EE] uppercase mb-2">
          Statutory Ambiguity Detected
        </h3>
        <p className="text-xs text-zinc-500 font-sans tracking-[0.1em] uppercase">
          The automated protocol could not securely bind a definitive classification.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="border border-zinc-900 bg-zinc-950/30 p-6 relative">
          <h4 className="text-[9px] font-sans tracking-[0.2em] text-[#F9F6EE] font-bold uppercase mb-4 flex items-center gap-1.5">
            <span className="text-[#CC4444] font-serif">§</span>A - COMPLIANCE GAP
          </h4>
          <div className="space-y-3">
            {complianceGaps.map((gap, index) => (
              <div key={index} className="flex items-start gap-2 text-xs text-zinc-400 font-sans tracking-wide">
                <span className="text-[#CC4444] mt-0.5">•</span>
                <p>{gap}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-zinc-900 bg-zinc-950/30 p-6 relative">
          <h4 className="text-[9px] font-sans tracking-[0.2em] text-[#F9F6EE] font-bold uppercase mb-4 flex items-center gap-1.5">
            <span className="text-[#CC4444] font-serif">§</span>B - COMPETING HEADINGS
          </h4>
          <div className="space-y-4">
            {showFallbackHeadings ? (
              <p className="text-xs text-zinc-500 font-sans tracking-widest uppercase italic leading-relaxed">
                The system could not find a definitive domain match for "{description}".
              </p>
            ) : (
              competingHeadings.map((heading, index) => (
                <div key={index} className="flex items-center justify-between border-b border-zinc-900 pb-2">
                  <span className="text-sm font-sans tracking-widest text-[#F9F6EE] font-light">{heading.code}</span>
                  <span className="text-[8px] font-sans tracking-widest text-zinc-500 uppercase text-right max-w-[150px]">
                    {heading.description}
                  </span>
                </div>
              ))
            )}
            {!showFallbackHeadings && (
              <p className="text-[10px] text-zinc-500 font-sans tracking-wider leading-relaxed mt-2 italic">
                GRI 3(a) and 3(b) yielded insufficient relative weighting. Unresolved tie-break.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900 pt-8 flex flex-col items-center justify-center text-center">
        <button
          onClick={() => setReviewRequested(true)}
          disabled={reviewRequested}
          className={`px-10 py-4 font-sans text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 flex items-center gap-3 border ${
            reviewRequested
              ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/10 cursor-not-allowed"
              : "border-[#CC4444]/60 bg-transparent text-[#CC4444] hover:bg-[#CC4444] hover:text-[#000000] cursor-pointer shadow-[0_0_15px_rgba(204,68,68,0.05)]"
          }`}
        >
          {reviewRequested ? <UserCheck className="w-4 h-4" /> : <Gavel className="w-4 h-4" />}
          {reviewRequested ? "REVIEW REQUESTED" : "REQUEST SENIOR AUDITOR REVIEW"}
        </button>
        <span className="text-[9px] text-zinc-600 font-sans tracking-[0.15em] uppercase mt-3 max-w-sm">
          This commodity requires manual verification of Section Notes to ensure legal defensibility.
        </span>
      </div>
    </div>
  );
}
