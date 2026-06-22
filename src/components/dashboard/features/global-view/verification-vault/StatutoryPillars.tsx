"use client";

import React from "react";
import { FileText, ShieldCheck, Stamp, Fingerprint } from "lucide-react";
import { useProductStore } from "@/lib/store";
import { useVaultUpload } from "@/hooks/useVaultUpload";
import { VaultCard } from "./VaultCard";

// ─── 4 CORE STATUTORY TRUST PILLARS ─────────────────────────────────────────
const CORE_PILLARS = [
  {
    type: "IEC",
    title: "Import Export Code",
    subtitle: "DGFT, Ministry of Commerce",
    description: "Mandatory 10-digit statutory identification for conducting international trade from India.",
    icon: FileText,
    tooltip: "Mandatory 10-digit statutory identification authorized and issued by the Directorate General of Foreign Trade (DGFT), Ministry of Commerce. Functions as the foundational ledger reference for global cross-border customs shipping clearance from Indian territory."
  },
  {
    type: "GSTIN",
    title: "GSTIN Registration",
    subtitle: "Department of Revenue",
    description: "Statutory tax identification registry essential for domestic material flow validation.",
    icon: ShieldCheck,
    tooltip: "Sovereign 15-digit national tax administration index verified directly against the Central Department of Revenue ledger. Validates domestic supply-chain flow integrity, fiscal compliance clearance, and official export-ready shipment routing protocols."
  },
  {
    type: "MSME",
    title: "Udyam MSME Registry",
    subtitle: "Ministry of MSME",
    description: "Sovereign enterprise categorization unlocking institutional benefits and credit guarantees.",
    icon: Fingerprint,
    tooltip: "Official industrial enterprise categorization signed and locked under the Ministry of Micro, Small, and Medium Enterprises. Authenticates corporate asset metrics, production line allocations, and validates eligibility for sovereign trade credit guarantees and international export subvention benefits."
  },
  {
    type: "INDIAS_TOP_10_EXPORTER",
    title: "Elite Exporter Index",
    subtitle: "HindTrade Sovereign Board",
    description: "Premium ranking accreditation for top tier global volume distributors and manufacturers.",
    icon: Stamp,
    tooltip: "A premium proprietary algorithmic rating benchmark evaluated by the HindTrade Sovereign Trust Framework. Measures real-time transaction container throughput speed, continuous zero-defect shipping performance records, and absolute compliance index health ratings."
  }
];

export function StatutoryPillars({ isEditMode }: { isEditMode: boolean }) {
  const { firmDetails, multiVerifications } = useProductStore();

  const { uploadAsset, uploadingType, uploadError } = useVaultUpload(
    firmDetails.id || "",
    firmDetails.slug || ""
  );

  const handlePillarUpload = async (file: File, docType: string) => {
    try {
      await uploadAsset(file, docType);
    } catch (err) {
      console.error("Upload error inside vault view:", err);
    }
  };

  return (
    <>
      {uploadError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-4 mb-8 font-mono max-w-7xl mx-auto uppercase tracking-widest">
          SYSTEM ERROR: {uploadError}
        </div>
      )}

      <div className="mb-16 relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D4CAA3] uppercase">
            01 / STATUTORY COMPLIANCE DESK
          </span>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {CORE_PILLARS.map((pillar) => {
            const record = multiVerifications?.find(v => v.document_type === pillar.type);

            return (
              <VaultCard
                key={pillar.type}
                docType={pillar.type}
                label={pillar.title}
                subtitle={pillar.subtitle}
                description={pillar.description}
                icon={pillar.icon}
                currentRecord={record}
                onUploadComplete={(file) => handlePillarUpload(file, pillar.type)}
                isUploading={uploadingType === pillar.type}
                tooltipText={pillar.tooltip}
                isEditMode={isEditMode}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
