"use client";

import React, { memo } from "react";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import { VerificationBadges } from "@/components/dashboard/VerificationBadges";
import { useProductStore } from "@/lib/store";

export const HeroBadges = memo(function HeroBadges() {
  const multiFirm = useProductStore((s) => s.multiFirm);
  const multiVerifications = useProductStore((s) => s.multiVerifications);
  const trustScore = useProductStore((s) => s.firmDetails.trust_score);
  const iecStatus = useProductStore((s) => s.firmDetails.iec_status);

  return (
    <div className="relative z-20">
      {multiFirm ? (
        <VerificationBadges
          iecStatus={multiFirm.iec_status}
          identityAnchored={multiFirm.identity_anchored}
          trustScore={multiFirm.sovereign_trust_score}
          verifications={multiVerifications}
        />
      ) : (
        <div className="flex items-center flex-wrap gap-3">
          <Badge className="bg-[#DEFF9A]/10 text-[#DEFF9A] border-[#DEFF9A]/20 rounded-none px-3 py-1 text-[10px] tracking-widest font-mono">
            TRUST SCORE: {trustScore}%
          </Badge>
          <div className="flex items-center gap-1.5 text-[#F9F6EE] text-[10px] tracking-widest font-mono uppercase px-2 py-1 border border-white/20 bg-white/5">
            <ShieldCheck className="w-3 h-3" />
            Identity Anchored
          </div>
        </div>
      )}
    </div>
  );
});
