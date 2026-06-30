"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function TradeExecutionTelemetry() {
  const steps = [
    "RFQ & Escrow",
    "OEM Custom",
    "AI Quality",
    "DDP Shipping",
  ];

  return (
    <div className="w-full mt-12 flex flex-col gap-8">
      {/* 1. Live Factory Node Status */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3"
      >
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" as any }}
          className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"
        />
        <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
          Factory Node: Jalandhar // Status: Export Ready
        </span>
      </motion.div>

      {/* 2. Horizontal Trade Lifecycle Stepper */}
      <div 
        className="relative w-full py-2"
        style={{ WebkitMaskImage: "linear-gradient(to right, black 85%, transparent 100%)" }}
      >
        <div className="flex items-center justify-between relative z-10">
          {steps.map((step, index) => (
            <div key={step} className="flex flex-col gap-3 relative z-10 w-1/4">
              {/* Step Diamond/Point */}
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                className="w-1.5 h-1.5 bg-zinc-300 rotate-45 relative z-20"
              />
              {/* Step Label */}
              <motion.span 
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.1 }}
                className="font-sans text-[10px] md:text-[11px] text-zinc-400 tracking-wide"
              >
                {step}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Connecting Lines */}
        <div className="absolute top-[11px] left-0 w-full h-[1px] flex z-0">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1 h-full relative">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 + 0.2, ease: "easeInOut" as any }}
                className="absolute inset-0 bg-white/10 origin-left"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Risk Mitigation Micro-Cards */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-4 border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-colors rounded-lg flex flex-col gap-2 group cursor-default"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">Trade Security</span>
          </div>
          <p className="font-sans text-[11px] text-zinc-400 leading-relaxed">
            100% Escrow Protection via HindTrade Vault.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="p-4 border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-colors rounded-lg flex flex-col gap-2 group cursor-default"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">Quality Guarantee</span>
          </div>
          <p className="font-sans text-[11px] text-zinc-400 leading-relaxed">
            Pre-shipment AI audit & 3rd-party physical inspection.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
