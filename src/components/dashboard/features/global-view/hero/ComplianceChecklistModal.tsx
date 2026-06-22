"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";

interface ComplianceChecklistModalProps {
  onClose: () => void;
  readiness: number;
  dialColor: string;
  circumference: number;
  offset: number;
  firmDetails: any;
  inventoryCount: number;
  docsCount: number;
  complianceGaps: string[];
}

export function ComplianceChecklistModal({
  onClose,
  readiness,
  dialColor,
  circumference,
  offset,
  firmDetails,
  inventoryCount,
  docsCount,
  complianceGaps,
}: ComplianceChecklistModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-2xl p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 24 }}
        transition={{ type: "spring", damping: 22, stiffness: 260 }}
        className="bg-[#0A0A0A] border border-[#D4CAA3]/20 w-full max-w-lg relative shadow-[0_0_80px_rgba(212,202,163,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4CAA3]/60 to-transparent" />
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-600 hover:text-[#D4CAA3] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative w-24 h-24 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke={dialColor}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-mono font-bold" style={{ color: dialColor }}>
                  {readiness}%
                </span>
                <span className="text-[8px] font-mono text-zinc-600 tracking-widest">READY</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif text-[#F9F6EE] mb-1">Export Readiness</h3>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                {readiness >= 80
                  ? "Your firm is export-ready. Agent Ekayan is fully operational."
                  : readiness >= 50
                  ? "Good progress. Complete the items below to reach full readiness."
                  : "Complete the compliance checklist to activate your sovereign terminal."}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[9px] font-mono tracking-[0.25em] text-zinc-600 uppercase mb-3">Compliance Checklist</div>
            {[
              { label: "IEC Status verified", done: firmDetails.iec_status === "VERIFIED" },
              { label: "Product inventory seeded", done: inventoryCount > 0 },
              {
                label: "2+ certifications added",
                done: docsCount >= 2,
              },
              { label: "Firm profile complete", done: firmDetails.trust_score >= 50 },
            ].map(({ label, done }) => (
              <div
                key={label}
                className={`flex items-center gap-3 p-3 border transition-colors ${
                  done ? "border-[#DEFF9A]/15 bg-[#DEFF9A]/5" : "border-white/5 bg-[#111111]"
                }`}
              >
                <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-[#DEFF9A]/20" : "bg-white/5"}`}>
                  {done ? <CheckCircle2 className="w-3 h-3 text-[#DEFF9A]" /> : <AlertTriangle className="w-3 h-3 text-zinc-600" />}
                </div>
                <span className={`text-xs font-sans ${done ? "text-[#F9F6EE]" : "text-zinc-500"}`}>{label}</span>
                <span className={`ml-auto text-[9px] font-mono ${done ? "text-[#DEFF9A]" : "text-zinc-700"}`}>
                  {done ? "DONE" : "PENDING"}
                </span>
              </div>
            ))}
          </div>

          {complianceGaps.length > 0 && (
            <div className="mt-5 p-4 bg-[#D4CAA3]/5 border border-[#D4CAA3]/15">
              <div className="text-[9px] font-mono tracking-[0.25em] text-[#D4CAA3] uppercase mb-2 flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3" /> Next Actions
              </div>
              <ul className="space-y-1.5">
                {complianceGaps.map((g, i) => (
                  <li key={i} className="text-xs text-zinc-400 font-sans flex items-start gap-2">
                    <span className="text-[#D4CAA3] mt-0.5 shrink-0">→</span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
