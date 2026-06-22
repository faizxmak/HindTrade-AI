"use client";

import React from "react";
import { Map } from "lucide-react";
import { useProductStore } from "@/lib/store";
import dynamic from 'next/dynamic';
import { VaultSkeleton } from '@/components/dashboard/shared/skeletons/VaultSkeleton';

const StatutoryPillars = dynamic(() => import('./StatutoryPillars').then(mod => mod.StatutoryPillars), { ssr: false, loading: () => <VaultSkeleton /> });
import { CustomCertGrid } from "./CustomCertGrid";

interface VaultSectionProps {
  hasWriteAccess: boolean;
  isEditMode: boolean;
}

export function VaultSection({ hasWriteAccess, isEditMode }: VaultSectionProps) {
  const { firmDetails, documents, multiVerifications } = useProductStore();
  const activeEditMode = isEditMode && hasWriteAccess;

  return (
    <section className="py-24 px-8 md:px-12 bg-[#050505] relative break-inside-avoid border border-white/5 rounded-xl overflow-hidden">
      {activeEditMode && (
        <div className="font-sans text-[10px] tracking-[0.25em] bg-zinc-950 text-[#D4CAA3] py-2 text-center uppercase border-b border-[#D4CAA3]/10 w-full mb-6">
          SYSTEM MANAGEMENT MODE ACTIVE: SOVEREIGN INGESTION CHANNELS UNLOCKED
        </div>
      )}
      {/* Background visualization */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.02] pointer-events-none flex items-center justify-center">
        <Map className="w-[800px] h-[800px] text-[#22D3EE]" strokeWidth={0.2} />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 relative z-10">
        <div>
          <span className="text-xl font-serif font-semibold uppercase tracking-[0.15em] text-[#D4CAA3] mb-4 block">
            Institutional Trust Layer
          </span>
          <div className="flex items-center gap-3">
            <h2 className="text-4xl md:text-5xl font-serif text-[#F9F6EE] tracking-tight">
              Verification Vault
            </h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-[#D4CAA3]/40 to-transparent" />
          </div>
          <p className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase mt-4">
            Secured Sovereign Ledger • Node ID: HT-{firmDetails.id?.substring(0, 8) || "SANDBOX"}
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-zinc-700 font-mono text-[9px] tracking-widest uppercase text-right">
            {(multiVerifications?.length || 0) + (documents?.length || 0)} ANCHORED ASSETS<br/>
            AUDIT V3.2 • ACTIVE
          </div>
        </div>
      </div>

      <StatutoryPillars isEditMode={activeEditMode} />
      
      <CustomCertGrid isEditMode={activeEditMode} />
      
    </section>
  );
}
