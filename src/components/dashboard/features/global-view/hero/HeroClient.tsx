"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { HeroBanner } from "./HeroBanner";
import { HeroIdentity } from "./HeroIdentity";
import { HeroActionDeck } from "./HeroActionDeck";
import { HeroBadges } from "./HeroBadges";
import { StatsTicker } from "./StatsTicker";
import { ComplianceChecklistModal } from "./ComplianceChecklistModal";
import { ComplianceStrip as HeroComplianceStrip } from "./HeroComplianceStrip";
import { ReadinessGauge as HeroReadinessGauge } from "./HeroReadinessGauge";
import { useProductStore } from "@/lib/store";

interface HeroClientProps {
  onOpenAI?: () => void;
  hasWriteAccess: boolean;
  isEditMode: boolean;
  setIsEditMode: (val: boolean) => void;
}

function calcReadiness(
  iec_status: string,
  inventoryCount: number,
  trust_score: number,
  docCount: number
): { score: number; missing: string[] } {
  let score = 0;
  const missing: string[] = [];

  if (iec_status === "VERIFIED") score += 25;
  else missing.push("IEC Registration - not yet verified");

  if (inventoryCount > 0) score += 25;
  else missing.push("Add at least 1 product to the Digital Inventory");

  if (trust_score >= 60) score += 35;
  else missing.push(`Complete firm profile - current trust: ${trust_score}%`);

  if (docCount >= 2) score += 15;
  else missing.push(`Verification Vault - needs ${2 - docCount} more certificate(s)`);

  return { score: Math.min(score, 100), missing };
}

export function HeroClient({
  onOpenAI,
  hasWriteAccess,
  isEditMode,
  setIsEditMode
}: HeroClientProps) {
  const { firmDetails, inventory, documents } = useProductStore();
  const [showCompliance, setShowCompliance] = useState(false);

  const { score: readiness, missing: complianceGaps } = calcReadiness(
    firmDetails.iec_status,
    inventory.length,
    firmDetails.trust_score,
    documents.length
  );

  const circumference = 2 * Math.PI * 15.9155;
  const offset = circumference - (readiness / 100) * circumference;
  const dialColor = readiness >= 75 ? "#DEFF9A" : readiness >= 50 ? "#D4CAA3" : "#EF4444";

  return (
    <div className="relative w-full border-b border-white/5 bg-[#0A0A0A] -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-[-24px] md:mb-[-32px] rounded-xl overflow-hidden">
      <div className="h-[380px] md:h-[480px] w-full relative overflow-hidden">
        <div className="scan-line z-10" />
        <HeroBanner isEditMode={isEditMode} />
        
        <div className="absolute top-6 left-6 z-30">
          <HeroComplianceStrip iecStatus={firmDetails.iec_status} identityAnchored={firmDetails.identity_anchored ?? false} />
        </div>

        <div className="absolute top-6 right-6 flex items-center gap-3 z-20">
          {/* Admin Toggle */}
          {hasWriteAccess ? (
            <div className="flex items-center gap-2.5 bg-black/70 backdrop-blur-md px-4 py-2.5 border border-white/10">
              <span className="text-[9px] font-mono tracking-[0.2em] text-zinc-400 uppercase">Edit Mode</span>
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className={`relative inline-flex h-4 w-8 shrink-0 cursor-pointer rounded-full border border-white/10 transition-colors duration-200 ${isEditMode ? 'bg-[#D4CAA3]' : 'bg-zinc-800/40'}`}
              >
                <span className={`pointer-events-none inline-block h-[14px] w-[14px] transform rounded-full bg-black transition duration-200 ${isEditMode ? 'translate-x-3.5' : 'translate-x-0'}`} />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-1.5 font-sans text-[9px] tracking-widest text-zinc-500 uppercase border border-zinc-800/80 px-3 py-1.5 rounded bg-zinc-950/40 select-none">
              <span className="w-1 h-1 bg-zinc-600 rounded-full" />
              <span>Read-Only Ledger</span>
            </div>
          )}

          {hasWriteAccess ? (
            <button
              onClick={() => setShowCompliance(true)}
              className="flex items-center gap-3 bg-black/70 backdrop-blur-md px-4 py-2.5 border border-white/10 hover:border-[#D4CAA3]/40 transition-all group trust-glow"
            >
              <HeroReadinessGauge trustScore={readiness} />
              <ChevronRight className="w-3 h-3 text-zinc-700 group-hover:text-[#D4CAA3] transition-colors" />
            </button>
          ) : (
            <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-md px-4 py-2.5 border border-white/10 font-mono text-[9px] tracking-[0.2em] text-[#DEFF9A] uppercase select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Sovereign Node Certified</span>
            </div>
          )}
        </div>

        <div className="ShowroomHeader_bottom absolute bottom-0 left-0 px-8 lg:px-12 flex flex-col w-full z-20 pb-8">
          <div className="space-y-3 max-w-4xl w-full">
            <HeroBadges />
            <HeroIdentity />
            <HeroActionDeck onChatOpen={onOpenAI} isPending={false} />
          </div>
        </div>
      </div>

      <StatsTicker />

      {showCompliance && (
        <ComplianceChecklistModal
          onClose={() => setShowCompliance(false)}
          readiness={readiness}
          dialColor={dialColor}
          circumference={circumference}
          offset={offset}
          firmDetails={firmDetails}
          inventoryCount={inventory.length}
          docsCount={documents.length}
          complianceGaps={complianceGaps}
        />
      )}
    </div>
  );
}
