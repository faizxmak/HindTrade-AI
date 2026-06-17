"use client";

import { motion } from "framer-motion";
import { Loader2, ShieldCheck, UserCheck } from "lucide-react";

type LiveEngineData = {
  hsnCode: string;
  rationale: string;
  confidence: number;
  matrix: {
    step1: string;
    step2: string;
    step3: string;
  };
  griSequence: {
    gri1: string;
    gri2: string;
    gri3: string;
    gri4: string;
    gri5: string;
    gri6: string;
  };
};

type Props = {
  hsnCode: string;
  liveEngineData: LiveEngineData | null;
  flagUncertainty: boolean;
  isAnalyzing: boolean;
  isSubmitting: boolean;
  isValidatingHsn: boolean;
  onFlagUncertaintyChange: (nextValue: boolean) => void;
  onManualAudit: () => void;
  onFinalize: () => void;
};

export function WizardStepFourHsn({
  hsnCode,
  liveEngineData,
  flagUncertainty,
  isAnalyzing,
  isSubmitting,
  isValidatingHsn,
  onFlagUncertaintyChange,
  onManualAudit,
  onFinalize,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      {isAnalyzing || isValidatingHsn ? (
        <div className="flex flex-col items-center justify-center p-8 text-center animate-pulse py-16">
          <span className="h-2 w-2 rounded-full bg-[#D4CAA3] shadow-[0_0_12px_rgba(212,202,163,1)] mb-4" />
          <span className="font-sans text-[10px] tracking-[0.3em] text-[#D4CAA3] uppercase font-bold">
            Executing Symbolic Rule Matrix Match
          </span>
          <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-wider mt-1">
            Securing cryptographic audit trace vectors...
          </span>
        </div>
      ) : (
        <>
          <div className="bg-[#050505] border border-white/5 p-4 flex justify-between items-center">
            <div>
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                Symbolic Neural Classification Code
              </span>
              <h2 className="font-serif text-3xl tracking-wider text-white mt-1">HSN {hsnCode || "9506.99.20"}</h2>
            </div>
            <span className="bg-[#D4CAA3]/10 border border-[#D4CAA3]/30 text-[#D4CAA3] text-[9px] font-mono px-3 py-1 font-bold uppercase tracking-wider">
              GRI 1-6 LOCK active
            </span>
          </div>

          <div className="bg-zinc-950 border border-white/5 p-4 rounded-sm">
            <span className="text-[8px] font-mono text-zinc-500 block mb-2 uppercase tracking-widest">
              Computed GRI Sequence Trace
            </span>
            <p className="font-sans text-[11px] tracking-wide text-zinc-300 leading-relaxed normal-case">
              {liveEngineData?.rationale || "Sovereign validation complete. Classification logic locked."}
            </p>
          </div>

          <div className="bg-[#050505] border border-white/5 p-4 rounded-sm">
            <span className="text-[8px] font-mono text-zinc-500 block mb-3 uppercase tracking-widest">
              GRI 1-6 Sovereign Passed Matrices
            </span>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((index) => {
                const isPassed = liveEngineData?.griSequence?.[`gri${index}` as keyof LiveEngineData["griSequence"]] === "passed";
                const isSkipped = liveEngineData?.griSequence?.[`gri${index}` as keyof LiveEngineData["griSequence"]] === "skipped";

                return (
                  <div key={index} className="flex items-center gap-2 border border-white/5 bg-zinc-950 px-3 py-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPassed
                          ? "bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,1)]"
                          : isSkipped
                            ? "bg-zinc-600"
                            : "bg-red-500/50"
                      }`}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">GRI 0{index}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[#D4CAA3]/5 border border-[#D4CAA3]/10 p-4">
            <input
              type="checkbox"
              id="uncertaintyToggle"
              checked={flagUncertainty}
              onChange={(e) => onFlagUncertaintyChange(e.target.checked)}
              className="mt-1 cursor-pointer accent-[#D4CAA3]"
            />
            <label htmlFor="uncertaintyToggle" className="cursor-pointer select-none">
              <span className="text-xs font-serif text-[#F9F6EE] block uppercase tracking-wide">
                Flag Compliance Uncertainty
              </span>
              <span className="text-[9px] font-sans text-zinc-500 block leading-normal mt-1">
                Neural symbolic check is uncertain? Lock button and switch routing directly to Human-in-the-Loop verification request.
              </span>
            </label>
          </div>
        </>
      )}

      <div className="mt-8 pt-6 border-t border-white/5 flex justify-between">
        <div />
        {flagUncertainty ? (
          <button
            onClick={onManualAudit}
            disabled={isSubmitting || isAnalyzing || isValidatingHsn}
            className="flex items-center gap-2 bg-amber-600 text-white hover:bg-amber-500 font-mono text-[10px] tracking-widest uppercase px-6 py-3.5 transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> REQUESTING...
              </>
            ) : (
              <>
                <UserCheck className="w-3.5 h-3.5" /> REQUEST MANUAL AUDIT FROM HINDTRADE AI TEAM
              </>
            )}
          </button>
        ) : (
          <button
            onClick={onFinalize}
            disabled={isSubmitting || isAnalyzing || isValidatingHsn}
            className="flex items-center gap-2 bg-[#D4CAA3] text-black hover:bg-white font-mono text-[10px] tracking-widest uppercase px-6 py-3.5 transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> INGESTING...
              </>
            ) : (
              <>
                <ShieldCheck className="w-3.5 h-3.5" /> FINALIZE & INGEST
              </>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}
