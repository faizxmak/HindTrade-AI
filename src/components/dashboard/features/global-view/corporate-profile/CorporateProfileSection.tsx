"use client";

import React from "react";
import { MetricsLedger } from "./MetricsLedger";
import { InstitutionalNarrative } from "./InstitutionalNarrative";
import { ActionButtons } from "./ActionButtons";
import { StatusCards } from "./StatusCards";
import { useProductStore } from "@/lib/store";

export function CorporateProfileSection() {
  const { firmDetails, documents } = useProductStore();

  const verifiedDocsCount = documents.filter(d => d.status === "verified" || d.status === "VERIFIED").length;
  const totalDocsCount = Math.max(documents.length, 4);

  return (
    <section className="w-full py-16 px-6 max-w-7xl mx-auto bg-[#0A0A0A] border border-white/5 rounded-xl overflow-hidden">
      <span className="font-sans text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-4 block">
        INSTITUTIONAL OVERVIEW
      </span>
      <h2 className="font-serif text-3xl font-normal text-zinc-100 tracking-wide mb-12">
        Corporate Profile & Sovereign Operational Ledger
      </h2>

      <MetricsLedger />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <InstitutionalNarrative
          location={firmDetails?.location || "Jalandhar, India"}
          name={firmDetails?.name || "The Entity"}
          yearsInTrade={firmDetails?.years_in_trade || "51"}
          globalPresenceCount={Object.keys(firmDetails?.global_presence || {}).length || 10}
        >
          <ActionButtons />
        </InstitutionalNarrative>

        <StatusCards
          iecStatus={firmDetails?.iec_status || "VERIFIED"}
          identityAnchored={firmDetails?.identity_anchored ?? false}
          moq={firmDetails?.domestic_presence?.moq || "200 UNITS"}
          verifiedDocsCount={verifiedDocsCount}
          totalDocsCount={totalDocsCount}
        />
      </div>
    </section>
  );
}
