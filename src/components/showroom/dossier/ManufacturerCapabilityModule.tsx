"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, Factory, CheckCircle2, History, Award } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/types/trade-asset";
import Image from "next/image";

interface Props { asset: TradeAsset; }

const AWARDS = [
  { id: 1, img: "/images/thumb_680a253193dd6795987010.jpg", title: "Export Excellence Award" },
  { id: 2, img: "/images/thumb_680a253c8f4ec194035767.jpg", title: "Top Quality Manufacturer" },
  { id: 3, img: "/images/thumb_680a2525d8d02113595794.jpg", title: "State Exporter Gold" },
  { id: 4, img: "/images/thumb_680a25461edf1815382385.jpg", title: "National Sports Award" },
];

const CERTIFICATIONS = [
  "SMETA (Sedex Members Ethical Trade Audit)",
  "SEDEX (Supplier Ethical Data Exchange)",
  "ISO 9001:2015 Quality Management",
  "ZED Gold (Zero Defect Zero Effect)"
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as any } },
};

export function ManufacturerCapabilityModule({ asset }: Props) {
  const { manufacturerCapability: mc } = asset;

  return (
    <section id="module-09" className="py-16 border-b border-white/[0.05] relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="09" label="Manufacturer Capability Profile" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar: Corporate Heritage & Compliance Ledger */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Partner Identity Card */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/80 backdrop-blur-sm p-6 flex flex-col gap-6">
            <div className="flex items-start gap-4 border-b border-white/[0.05] pb-6">
              <div className="w-12 h-12 rounded border border-white/10 flex items-center justify-center bg-black shrink-0">
                <Factory className="w-5 h-5 text-zinc-500" />
              </div>
              <div>
                <div className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-1">Verified Partner</div>
                <div className="font-serif text-xl text-zinc-100 font-light leading-tight">{mc.partnerName}</div>
                <div className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest mt-1">{mc.partnerId}</div>
              </div>
            </div>

            {/* Corporate Heritage Summary */}
            <div className="flex items-center gap-2 font-sans text-[10px] tracking-widest text-zinc-500 uppercase">
              <History className="w-3 h-3" /> Corporate Heritage
            </div>
            <div className="font-sans text-sm text-zinc-400 leading-relaxed">
              <span className="text-zinc-200 font-bold block mb-2">67+ Years of Industry Expertise</span>
              Established in 1957, bringing decades of precision craftsmanship to modern sovereign supply chains. Trusted by leading brands across 30+ countries worldwide.
            </div>
          </div>

          {/* Compliance Ledger */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/80 backdrop-blur-sm p-6 flex flex-col">
            <div className="flex items-center gap-2 font-sans text-[10px] tracking-widest text-zinc-500 uppercase mb-5">
              <Shield className="w-3.5 h-3.5" /> Compliance Ledger
            </div>
            <div className="flex flex-col">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3 py-3 border-b border-white/[0.05] last:border-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="font-sans text-xs text-zinc-300 leading-snug">{cert}</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Right Area: Verified Archive Gallery & Metrics */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Operation", value: "67", suffix: "Yrs" },
              { label: "Machines", value: mc.machineCount, suffix: "+" },
              { label: "Workforce", value: mc.workerCount, suffix: "+" },
              { label: "Facility", value: (mc.factoryAreaSqft / 1000).toFixed(0) + "K", suffix: "sq.ft" },
            ].map(({ label, value, suffix }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/80 backdrop-blur-sm p-5"
              >
                <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest mb-3">{label}</div>
                <div className="font-serif text-3xl text-zinc-100 font-light leading-none tracking-tight">
                  {value}
                  <span className="font-sans text-xs text-zinc-600 ml-1 font-normal tracking-normal">{suffix}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Verified Archive Gallery */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/80 backdrop-blur-sm p-6 flex flex-col flex-1">
            <div className="flex items-center justify-between border-b border-white/[0.05] pb-5 mb-6">
              <div className="flex items-center gap-2 font-sans text-[10px] tracking-widest text-zinc-500 uppercase">
                <Award className="w-3.5 h-3.5" /> Export Award Archive
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 border border-emerald-500/20 bg-emerald-500/5 rounded font-mono text-[9px] uppercase tracking-widest text-emerald-400">
                <Shield className="w-2.5 h-2.5" /> Authenticated Asset
              </div>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {AWARDS.map((award) => (
                <motion.div key={award.id} variants={cardVariants} className="group relative cursor-pointer flex flex-col gap-3">
                  {/* Credential Image Container */}
                  <div className="relative aspect-[3/4] overflow-hidden border border-white/[0.05] rounded bg-black/50">
                    <img 
                      src={award.img} 
                      alt={award.title}
                      className="object-cover w-full h-full filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
                    />
                    
                    {/* Verification Overlay Badge */}
                    <div className="absolute top-2 right-2 bg-zinc-950/90 backdrop-blur-md border border-emerald-500/30 px-2 py-1 flex items-center gap-1.5 rounded shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                      <div className="w-1 h-1 rounded-full bg-emerald-500" />
                      <span className="font-mono text-[8px] text-emerald-400 uppercase tracking-widest leading-none mt-[1px]">Verified Archive</span>
                    </div>

                    {/* Dark gradient at bottom to ground image */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent opacity-50 pointer-events-none" />
                  </div>
                  
                  {/* Award Title */}
                  <div className="font-sans text-[9px] text-zinc-400 uppercase tracking-widest group-hover:text-zinc-200 transition-colors line-clamp-2">
                    {award.title}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}
