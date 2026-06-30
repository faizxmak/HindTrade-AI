"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useAuditVault } from "@/hooks/useAuditVault";
import { ConflictResolutionPanel } from "./ConflictResolutionPanel";

// Sub-components
import { ClassificationInput } from "./statutory-modules/ClassificationInput";
import { ClassificationLoadingState } from "./statutory-modules/ClassificationLoadingState";
import { TariffAssignmentSection } from "./statutory-modules/TariffAssignmentSection";
import { StatutoryRationaleSection } from "./statutory-modules/StatutoryRationaleSection";
import { CommercialLiabilitiesPanel } from "./statutory-modules/CommercialLiabilitiesPanel";
import { LogicTraceSection } from "./statutory-modules/LogicTraceSection";

export function StatutoryClassificationClient() {
  const {
    description, setDescription, isAuditing, currentStep, auditResult, error,
    reviewRequested, setReviewRequested, handleExecute, getBaseNoun, isAmbiguous
  } = useAuditVault();

  // Section A - Compliance Gap
  const complianceGaps = auditResult?.missing_attributes || 
    (auditResult?.reasoning ? [auditResult.reasoning] : [auditResult?.statutory_notes || "Insufficient specifications provided."]);

  // Section B - Competing Headings
  let competingHeadings = auditResult?.competing_headings || [];
  let showFallbackHeadings = false;

  if (competingHeadings.length === 0) {
    const lowerDesc = description.toLowerCase();
    if (lowerDesc.includes("laptop") || lowerDesc.includes("computer") || lowerDesc.includes("electronic")) {
      competingHeadings = [
        { code: "8471.30", description: "Automatic data processing machines (Chapter 84)" },
        { code: "8517.62", description: "Machines for the transmission of data (Chapter 85)" }
      ];
    } else if (lowerDesc.includes("shirt") || lowerDesc.includes("cotton") || lowerDesc.includes("apparel") || lowerDesc.includes("sweater")) {
      competingHeadings = [
        { code: "6109.10", description: "T-shirts, singlets of cotton (knitted)" },
        { code: "6109.90", description: "T-shirts of other textile materials" }
      ];
    } else {
      showFallbackHeadings = true;
    }
  }

  return (
    <>
      {/* Upper Header */}
      <header className="w-full max-w-6xl flex items-center justify-between border-b border-zinc-900 pb-6 mb-12 relative z-10">
        <Link href="/" className="flex items-center gap-2 group text-zinc-500 hover:text-[#D4CAA3] transition-colors">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-sans tracking-[0.25em] uppercase font-semibold">TERMINAL</span>
        </Link>
        <div className="bg-zinc-950 border border-zinc-800 px-3 py-1.5 flex items-center gap-2 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[9px] font-sans tracking-[0.2em] font-bold text-zinc-400">
            AUDITOR GRADE: 01(a) ENGINE
          </span>
        </div>
      </header>

      <main className="w-full max-w-6xl flex flex-col items-center relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif tracking-tight leading-snug text-[#F9F6EE] uppercase mb-3">
            FIND HSN THROUGH NEURO-SYMBOLIC AI
          </h1>
          <p className="text-[10px] text-[#DEFF9A] font-sans tracking-[0.25em] uppercase">
            Automated Legal Reasoning & Tariff Determination Protocol
          </p>
        </div>

        <ClassificationInput 
          description={description}
          setDescription={setDescription}
          isAuditing={isAuditing}
          handleExecute={handleExecute}
        />

        <ClassificationLoadingState 
          isAuditing={isAuditing}
          currentStep={currentStep}
        />

        {error && (
          <div className="w-full max-w-xl bg-red-950/10 border border-red-500/20 p-4 flex items-center gap-3 text-red-400 font-sans text-xs tracking-wider mb-12">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p className="uppercase tracking-[0.1em]">{error}</p>
          </div>
        )}

        <AnimatePresence>
          {auditResult && !isAuditing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-full"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/30 to-transparent animate-pulse pointer-events-none"></div>

              {isAmbiguous ? (
                <ConflictResolutionPanel
                  complianceGaps={complianceGaps}
                  competingHeadings={competingHeadings}
                  showFallbackHeadings={showFallbackHeadings}
                  description={description}
                  reviewRequested={reviewRequested}
                  setReviewRequested={setReviewRequested}
                />
              ) : (
                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-4 border-t border-zinc-900 pt-8">
                  
                  <div className="lg:col-span-2 space-y-8">
                    <TariffAssignmentSection hsnCode={auditResult.hsn_code} />
                    <StatutoryRationaleSection 
                      hsnCode={auditResult.hsn_code} 
                      statutoryNotes={auditResult.statutory_notes}
                      gri2Rule={auditResult.gri_rules?.gri_2}
                    />
                    <CommercialLiabilitiesPanel />
                  </div>

                  <div className="lg:col-span-1 space-y-8">
                    <LogicTraceSection 
                      description={description}
                      getBaseNoun={getBaseNoun}
                      griRules={auditResult.gri_rules}
                    />
                  </div>

                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
