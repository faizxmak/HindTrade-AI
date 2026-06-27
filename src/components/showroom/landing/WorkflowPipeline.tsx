"use client";

import React from "react";

const PIPELINE_STEPS = [
  { 
    title: "FACTORY & MSME ONBOARDING", 
    desc: "Physical verification of production factories and MSMEs across Indian industrial clusters. Infrastructure, labor standards, and legal entities are authenticated.",
    status: "NODE: VERIFIED",
    tags: ["KYC", "GEO-TAGGED"]
  },
  { 
    title: "CAPABILITY & INVENTORY MAPPING", 
    desc: "Scattered factory data is digitized. Machine specs, production bandwidth, and max yield are mapped. Global orders are dynamically routed to factories with exact matching capabilities.",
    status: "SYSTEM: ACTIVE",
    tags: ["MACHINE SPECS", "YIELD PREDICTION"]
  },
  { 
    title: "THE VERIFICATION LAYER (QA + AI)", 
    desc: "A dual-layer security protocol. AI verifies trade documentation (ISO, CE, FDA) instantly, while strict manual QA inspections ensure physical product integrity on the floor.",
    status: "LAYER: SECURE",
    tags: ["AI DOC-SYNC", "MANUAL QA"]
  },
  { 
    title: "LIVE PRODUCTION TELEMETRY", 
    desc: "Absolute transparency for the global buyer. Real-time updates, including live video feeds and photographic evidence directly from the factory floor during the production run.",
    status: "FEED: LIVE",
    tags: ["VIDEO STREAM", "PHOTO LOGS"]
  },
  { 
    title: "SOVEREIGN EXPORT LOGISTICS", 
    desc: "Flexible, A-to-Z freight execution. Orchestrate delivery directly through HindTrade's verified logistics network, or execute a seamless handoff to the buyer's preferred third-party forwarder.",
    status: "PORT: READY",
    tags: ["FOB/CIF", "3RD-PARTY HNDOFF"]
  }
];

export function WorkflowPipeline() {
  return (
    <div className="py-24 w-full max-w-5xl mx-auto px-6">
      
      {/* Header */}
      <div className="mb-20 text-left">
        <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-wrap:balance] mb-4">
          Institutional Execution Pipeline
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-zinc-600" />
          <p className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase">
            System Architecture // Automated Flow
          </p>
        </div>
      </div>
      
      {/* Pipeline */}
      <div className="relative">
        {/* Connecting Vertical Line (Data Stream) */}
        <div className="absolute left-[11px] md:left-[19px] top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-zinc-600 to-transparent" />
        
        <div className="space-y-6">
          {PIPELINE_STEPS.map((step, i) => (
            <div key={i} className="relative flex items-stretch group cursor-default">
              
              {/* Timeline Node & Physics */}
              <div className="flex-shrink-0 w-6 md:w-10 relative flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-zinc-800 border border-[#050505] z-10 transition-all duration-500 group-hover:bg-[#D4CAA3] group-hover:border-[#D4CAA3] group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(212,202,163,0.8)]" />
              </div>
              
              {/* Node Card */}
              <div className="ml-6 md:ml-12 w-full">
                <div className="bg-[#111111] border border-white/5 p-6 md:p-8 rounded-xl relative transition-all duration-500 group-hover:border-[#D4CAA3]/30">
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                    <div className="flex items-center gap-4">
                      {/* Step Number */}
                      <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                        [ 0{i + 1} ]
                      </span>
                      
                      {/* Step Title */}
                      <h3 className="font-mono text-xs tracking-widest uppercase text-white">
                        {step.title}
                      </h3>
                    </div>
                    
                    {/* Status Badge */}
                    <div className="flex items-center gap-2 px-2.5 py-1 rounded-sm border border-white/5 bg-[#050505] shadow-inner">
                      {step.status === "FEED: LIVE" && (
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      )}
                      <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                        {step.status}
                      </span>
                    </div>
                  </div>
                  
                  {/* Step Description */}
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-2xl mb-4">
                    {step.desc}
                  </p>
                  
                  {/* Micro Tags */}
                  <div className="flex flex-wrap items-center gap-2">
                    {step.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded-sm font-mono text-[9px] text-[#D4CAA3] uppercase tracking-widest">
                        [{tag}]
                      </span>
                    ))}
                  </div>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
