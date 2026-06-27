"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, CheckCircle2, Clock, FileText } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/lib/showroom-products";

interface Props { asset: TradeAsset; }

const TABS = ["Certificates", "Testing Standards", "Inspection Timeline"] as const;
type Tab = typeof TABS[number];

const STATUS_COLORS = {
  active: { text: "text-[#DEFF9A]", border: "border-[#DEFF9A]/20", dot: "bg-[#DEFF9A]" },
  expiring: { text: "text-amber-400", border: "border-amber-400/20", dot: "bg-amber-400" },
  expired: { text: "text-red-400", border: "border-red-400/20", dot: "bg-red-400" },
};

const TIMELINE_STATUS = {
  completed: { icon: <CheckCircle2 className="w-3.5 h-3.5" />, color: "text-[#DEFF9A]", line: "bg-[#DEFF9A]/20" },
  scheduled: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-amber-400", line: "bg-amber-400/20" },
  pending: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-zinc-600", line: "bg-white/[0.04]" },
};

export function ComplianceModule({ asset }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Certificates");
  const { compliance } = asset;

  return (
    <section id="module-05" className="py-16 border-b border-white/[0.05]">
      <ModuleHeader number="05" label="Compliance & Certification" color="text-[#DEFF9A]" />

      {/* Compliance summary row */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Certificates", value: compliance.certificates.length, color: "text-[#D4CAA3]" },
          { label: "Factory Verified", value: compliance.factoryVerified ? "YES" : "NO", color: "text-[#DEFF9A]" },
          { label: "Inspection Ready", value: compliance.inspectionReadiness.toUpperCase(), color: "text-white" },
          { label: "Last Audit", value: compliance.lastAuditDate, color: "text-zinc-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="border border-white/[0.06] bg-white/[0.01] p-4">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-2">{label}</div>
            <div className={`font-sans text-sm font-bold ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      {/* Internal tabs */}
      <div className="border border-white/[0.07]">
        {/* Tab nav */}
        <div className="flex border-b border-white/[0.07]">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 font-sans text-[10px] tracking-[0.1em] uppercase transition-all ${
                activeTab === tab
                  ? "text-[#D4CAA3] bg-[#D4CAA3]/[0.04] border-b border-[#D4CAA3]"
                  : "text-zinc-600 hover:text-zinc-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6 min-h-[280px]">
          <AnimatePresence mode="wait">
            {activeTab === "Certificates" && (
              <motion.div
                key="certs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {compliance.certificates.map((cert) => {
                  const sc = STATUS_COLORS[cert.status];
                  return (
                    <div
                      key={cert.documentRef}
                      className={`flex items-start justify-between p-4 border ${sc.border} bg-white/[0.01]`}
                    >
                      <div className="flex items-start gap-3">
                        <FileText className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-1.5 h-1.5 rounded-full ${sc.dot} animate-pulse`} />
                            <span className="font-sans text-sm text-white font-bold uppercase tracking-wide">{cert.name}</span>
                          </div>
                          <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
                            {cert.issuedBy} · Ref: {cert.documentRef}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <div className={`font-sans text-[10px] uppercase tracking-widest mb-1 ${sc.text}`}>{cert.status}</div>
                        <div className="font-sans text-[10px] text-zinc-500">Valid until {cert.validUntil}</div>
                      </div>
                    </div>
                  );
                })}
                <div className="mt-3 flex items-center gap-2 font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
                  <Shield className="w-3 h-3 text-[#D4CAA3]" />
                  Verified by {compliance.verifiedBy}
                </div>
              </motion.div>
            )}

            {activeTab === "Testing Standards" && (
              <motion.div
                key="testing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                {compliance.testingStandards.map((std, i) => (
                  <div key={i} className="flex items-center gap-4 py-3.5 border-b border-white/[0.04]">
                    <span className="font-sans text-sm text-zinc-700 w-5">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-sans text-sm text-zinc-300">{std}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#DEFF9A] ml-auto" />
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "Inspection Timeline" && (
              <motion.div
                key="timeline"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <div className="absolute left-[17px] top-4 bottom-4 w-px bg-white/[0.05]" />
                <div className="space-y-4">
                  {compliance.inspectionTimeline.map((evt, i) => {
                    const s = TIMELINE_STATUS[evt.status];
                    return (
                      <div key={i} className="flex items-start gap-4 relative pl-1">
                        <div className={`w-8 h-8 border flex items-center justify-center shrink-0 bg-black z-10 ${s.color} border-current/20`}>
                          {s.icon}
                        </div>
                        <div className="pt-0.5">
                          <div className={`font-sans text-[10px] uppercase tracking-widest mb-0.5 ${s.color}`}>
                            {evt.status.toUpperCase()}
                          </div>
                          <div className="font-sans text-xs text-zinc-300 font-light mb-0.5">{evt.event}</div>
                          <div className="font-sans text-[10px] text-zinc-500">{evt.date}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
