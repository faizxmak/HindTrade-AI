"use client";

import React from "react";
import { ShieldCheck, Award } from "lucide-react";
import { useProductStore } from "@/lib/store";


const TRUST_BADGES = [
  { id: "iec",  label: "IEC",       icon: ShieldCheck, status: "VERIFIED" },
  { id: "gst",  label: "GST",       icon: ShieldCheck, status: "ACTIVE" },
  { id: "msme", label: "MSME",      icon: Award,       status: "VERIFIED" },
  { id: "iso",  label: "ISO 9001",  icon: Award,       status: "VERIFIED" },
];

export function TrustBadgesRow() {
  const iecStatus = useProductStore((s) => s.firmDetails?.iec_status);
  const identityAnchored = useProductStore((s) => s.firmDetails?.identity_anchored);
  const multiVerifications = useProductStore((s) => s.multiVerifications);

  return (
    <div className="mt-10 flex flex-wrap items-center gap-y-4 divide-x divide-white/5 border border-white/5 bg-[#0D0D0D] px-6 py-4 rounded-none">
      <span className="text-[9px] font-sans tracking-[0.25em] text-zinc-500 uppercase mr-4">
        Trust Anchors
      </span>
      {TRUST_BADGES.map(({ id, label, icon: Icon }) => {
        let isVerified = false;
        const isIec = id === "iec";

        if (id === "iec") {
          isVerified = String(iecStatus).toUpperCase() === "VERIFIED";
        } else if (id === "gst" || id === "msme") {
          const hasDoc = (multiVerifications || []).some(
            v => v.document_type?.toLowerCase().includes(id) && v.status === 'APPROVED'
          );
          isVerified = hasDoc || identityAnchored === true;
        } else if (id === "iso") {
          isVerified = (multiVerifications || []).some(
            v => v.document_type?.toLowerCase().includes("iso") && v.status === 'APPROVED'
          );
        }

        return (
          <div
            key={id}
            className="flex items-center gap-2 px-4 py-1"
          >
            <Icon className={`w-3.5 h-3.5 ${isVerified ? "text-[#D4CAA3]" : "text-zinc-600"}`} />
            <span className="font-sans text-[10px] tracking-[0.2em] font-semibold uppercase text-zinc-300">
              {label}
            </span>
            {isVerified && (
              <div
                className={`h-1.5 w-1.5 rounded-full bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,1)] ${
                  isIec ? "animate-pulse" : ""
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
