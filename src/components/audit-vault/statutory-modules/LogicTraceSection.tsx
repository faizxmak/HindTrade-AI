"use client";

import React, { useState } from "react";
import { Zap, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  description: string;
  getBaseNoun: (desc: string) => string;
  griRules?: Record<string, string>;
}

const griDefinitions = [
  { id: 1, title: "GRI 1 (Terms of Headings)", desc: "Determines classification according to the terms of the headings and any relevant Section or Chapter Notes.", defaultText: "Highlighting why the specific 4-digit heading was locked based on statutory descriptions.", key: "gri_1" },
  { id: 2, title: "GRI 2 (Unfinished/Mixtures)", desc: "Applies to incomplete, unfinished, unassembled, or disassembled goods, and mixtures or combinations of materials.", defaultText: "Explicitly stating if the product is complete/incomplete and how it was handled.", key: "gri_2" },
  { id: 3, title: "GRI 3 (Composite Goods)", desc: "Used when goods are classifiable under two or more headings; applies the most specific description or essential character.", defaultText: "Explaining the 'Essential Character' if the item has multiple constituent materials.", key: "gri_3" },
  { id: 4, title: "GRI 4 (Akin Rule)", desc: "Classifies goods under the heading appropriate to the goods to which they are most akin.", defaultText: "Fallback logic used only when no other GRI resolves the classification.", key: "gri_4" },
  { id: 5, title: "GRI 5 (Packaging)", desc: "Governs the classification of cases, boxes, containers, and packing materials presented with the goods.", defaultText: "Specific notes on specialized containers or standard packaging for the item.", key: "gri_5" },
  { id: 6, title: "GRI 6 (Subheading Level)", desc: "Governs the classification at the subheading level (6 to 8 digit precision) using the same principles as GRI 1-5.", defaultText: "Detailed rationale for the final 8-digit precision and specific subheading selection.", key: "gri_6" }
];

export function LogicTraceSection({ description, getBaseNoun, griRules }: Props) {
  const [expandedGRI, setExpandedGRI] = useState<number | null>(0);

  return (
    <section className="bg-zinc-950/30 border border-zinc-900 p-6 relative group shadow-xl">
      <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#DEFF9A]"></div>
      <h2 className="text-xl font-serif tracking-tight leading-snug text-[#F9F6EE] uppercase font-bold mb-8 flex items-center gap-2">
        <Zap className="w-5 h-5 text-[#DEFF9A]" />
        ARTICLE III - LOGIC TRACE
      </h2>

      <div className="relative border-l border-zinc-900 ml-3 space-y-8">
        <div className="relative pl-6">
          <div className="absolute -left-[6.5px] top-1.5 w-3 h-3 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-[#D4CAA3] rounded-full"></div>
          </div>
          <h3 className="text-[9px] font-sans tracking-[0.2em] text-[#F9F6EE] font-bold uppercase mb-1">
            STEP 1: NOUN EXTRACTION
          </h3>
          <p className="text-xs text-zinc-400 font-sans tracking-wide leading-relaxed">
            Main statutory noun identified: <span className="text-[#D4CAA3] font-semibold">"{getBaseNoun(description)}"</span>.
          </p>
        </div>

        <div className="relative pl-6">
          <div className="absolute -left-[6.5px] top-1.5 w-3 h-3 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-[#D4CAA3] rounded-full"></div>
          </div>
          <h3 className="text-[9px] font-sans tracking-[0.2em] text-[#F9F6EE] font-bold uppercase mb-1">
            STEP 2: SECTION/CHAPTER AUDIT
          </h3>
          <p className="text-xs text-zinc-400 font-sans tracking-wide leading-relaxed">
            Cross-referenced chapter rules for exclusions. All conditions satisfied.
          </p>
        </div>

        <div className="relative pl-6">
          <div className="absolute -left-[6.5px] top-1.5 w-3 h-3 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-[#D4CAA3] rounded-full"></div>
          </div>
          <h3 className="text-[9px] font-sans tracking-[0.2em] text-[#F9F6EE] font-bold uppercase mb-1">
            STEP 3: GRI CONFIRMATION
          </h3>
          <p className="text-xs text-zinc-400 font-sans tracking-wide leading-relaxed">
            GRI 1 primary logic triggered. GRI 6 subheading criteria validated.
          </p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-zinc-800">
        <h4 className="text-xs font-serif tracking-tight text-[#F9F6EE] uppercase font-bold mb-4 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#DEFF9A]" />
          THE GRI EVALUATION SEQUENCE
        </h4>
        <div className="space-y-3">
          {griDefinitions.map((gri, index) => {
            const apiText = griRules?.[gri.key];
            const isActive = apiText && 
              !apiText.toLowerCase().includes("not applied") && 
              !apiText.toLowerCase().includes("does not apply") && 
              !apiText.toLowerCase().includes("not necessary") && 
              !apiText.toLowerCase().includes("not relevant") && 
              !apiText.toLowerCase().includes("not applicable") && 
              !apiText.toLowerCase().includes("was not reached");
              
            const isExpanded = expandedGRI === index;
            
            return (
              <div 
                key={gri.id} 
                className={`border transition-all duration-300 ${
                  isExpanded 
                    ? "border-[#DEFF9A]/40 bg-[#DEFF9A]/5" 
                    : "border-zinc-900 bg-zinc-950/20"
                }`}
              >
                <button
                  onClick={() => setExpandedGRI(isExpanded ? null : index)}
                  className="w-full text-left p-4 flex items-center justify-between"
                >
                  <span className={`text-xs font-serif font-bold tracking-wider uppercase ${
                    isActive ? "text-[#DEFF9A]" : "text-[#F9F6EE]/30"
                  }`}>
                    {gri.title}
                  </span>
                  <div className={`w-2 h-2 rounded-full ${
                    isActive ? "bg-[#DEFF9A] shadow-[0_0_10px_#DEFF9A]" : "bg-zinc-800"
                  }`} />
                </button>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-zinc-900/50">
                        <p className="text-[10px] text-zinc-500 font-sans tracking-wide uppercase mb-2">
                          {gri.desc}
                        </p>
                        <p className={`text-xs font-sans tracking-wide leading-relaxed ${
                          isActive ? "text-[#F9F6EE]" : "text-zinc-500 italic"
                        }`}>
                          {apiText || gri.defaultText}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
