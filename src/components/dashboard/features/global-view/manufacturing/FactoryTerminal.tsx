"use client";

import React from "react";
import { motion } from "framer-motion";
import { Factory, Users, Boxes, Gauge, Lock } from "lucide-react";
import { useProductStore } from "@/lib/store";


export function FactoryTerminal() {
  const factoryArea = useProductStore((s) => s.firmDetails?.factory_area);
  const skilledWorkers = useProductStore((s) => s.firmDetails?.skilled_workers);
  const monthlyCapacity = useProductStore((s) => s.firmDetails?.monthly_capacity);
  const qualityYield = useProductStore((s) => s.firmDetails?.quality_yield);
  const machineUtilization = useProductStore((s) => s.firmDetails?.machine_utilization);
  const isEditMode = useProductStore((s) => s.isEditMode);

  const updateProfileStats = useProductStore((state) => state.updateProfileStats);

  const handleFactoryMetricBlur = async (key: string, value: string) => {
    try {
      await updateProfileStats({ [key]: value.trim() });
    } catch (err) {
      console.error("Failed to commit factory telemetry:", err);
    }
  };

  const stats = [
    {
      id: "area",
      label: "Factory Area",
      value: factoryArea || "0 SQ. FT.",
      fill: 72,
      icon: Factory,
      color: "#D4CAA3",
      field: "factory_area"
    },
    {
      id: "workers",
      label: "Skilled Workers",
      value: skilledWorkers || "0",
      fill: 60,
      icon: Users,
      color: "#22D3EE",
      field: "skilled_workers"
    },
    {
      id: "capacity",
      label: "Monthly Capacity",
      value: monthlyCapacity || "0 UNITS",
      fill: 85,
      icon: Boxes,
      color: "#DEFF9A",
      field: "monthly_capacity"
    },
    {
      id: "yield",
      label: "Quality Yield",
      value: qualityYield || "0%",
      fill: parseFloat(qualityYield as string) || 99.2,
      icon: Gauge,
      color: "#D4CAA3",
      field: "quality_yield",
      isAudited: true
    },
  ];

  const utilizationNum = parseInt(machineUtilization as string) || 87;

  return (
    <div className="w-full bg-zinc-950/40 backdrop-blur-md p-6 md:p-8 border border-white/5 shadow-[0_0_20px_rgba(212,202,163,0.01)] transition-all duration-300 ease-out hover:scale-[1.02] hover:border-[#D4CAA3]/15 hover:shadow-[0_0_25px_rgba(212,202,163,0.15)] rounded-none">
      {/* Terminal header */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-white/5 bg-transparent">
        <div className="w-2.5 h-2.5 rounded-full bg-[#DEFF9A]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#D4CAA3]" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <span className="text-[10px] font-sans tracking-[0.2em] uppercase ml-2 text-zinc-500 font-semibold">
          Factory Terminal
        </span>
      </div>

      {/* Stats with individual bars */}
      <div className="divide-y divide-white/[0.04]">
        {stats.map(({ id, label, value, fill, icon: Icon, field, isAudited }, idx) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="py-5 group hover:bg-white/[0.02] transition-colors"
          >
            {/* Label + Value row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-zinc-600 group-hover:text-[#D4CAA3] transition-colors" />
                <span className="font-sans text-[9px] tracking-[0.22em] text-zinc-500 uppercase font-semibold block">
                  {label}
                </span>
              </div>
              {isEditMode && !isAudited ? (
                <input
                  defaultValue={value}
                  onBlur={(e) => handleFactoryMetricBlur(field, e.target.value.trim())}
                  className="bg-transparent border-b border-[#D4CAA3]/30 outline-none font-sans text-xs md:text-sm text-zinc-100 font-bold tracking-wider uppercase text-right w-32 focus:border-[#D4CAA3] transition-colors"
                />
              ) : (
                <span className="font-sans text-xs md:text-sm text-zinc-100 font-bold tracking-wider uppercase flex items-center gap-1.5">
                  {value}
                  {isAudited && (
                    <span className="text-zinc-500 font-sans text-[9px] tracking-wider uppercase flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" /> [✓ AUDITED LEDGER]
                    </span>
                  )}
                </span>
              )}
            </div>

            {/* Progress bar */}
            <div className="h-[2px] bg-zinc-900 w-full relative mt-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${fill}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.1 + 0.2 }}
                viewport={{ once: true }}
                className="h-full absolute left-0 top-0 bg-zinc-400"
              />
              {/* Micro-glow terminating head element */}
              <motion.div
                initial={{ left: 0 }}
                whileInView={{ left: `${fill}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.1 + 0.2 }}
                viewport={{ once: true }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,1)]"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Machine Utilization — featured metric */}
      <div className="py-6 border-t border-white/[0.06] bg-transparent">
        <div className="flex items-center justify-between mb-3">
          <span className="font-sans text-[9px] tracking-[0.22em] text-zinc-500 uppercase font-semibold block">
            Machine Utilization
          </span>
          <span className="font-sans text-xs md:text-sm text-zinc-100 font-bold tracking-wider uppercase flex items-center gap-1.5">
            {utilizationNum}%
            <span className="text-zinc-500 font-sans text-[9px] tracking-wider uppercase flex items-center gap-1">
              <Lock className="w-2.5 h-2.5" /> [✓ AUDITED LEDGER]
            </span>
          </span>
        </div>
        <div className="h-[2px] bg-zinc-900 w-full relative mt-3">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${utilizationNum}%` }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: true }}
            className="h-full absolute left-0 top-0 bg-zinc-400"
          />
          <motion.div
            initial={{ left: 0 }}
            whileInView={{ left: `${utilizationNum}%` }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,1)]"
          />
        </div>
      </div>
    </div>
  );
}
