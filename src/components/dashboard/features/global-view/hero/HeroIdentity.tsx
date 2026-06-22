"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, HelpCircle, CheckCircle2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useProductStore } from "@/lib/store";
import { useFieldSync } from "@/hooks/useFieldSync";

const TARIFF_CHAPTER_REGISTRY: Record<string, string> = {
  "95": "Toys, games and sports requisites; parts and accessories thereof (DGFT Schedule 1 / HS Code Division)",
  "42": "Articles of leather; saddlery and harness; travel goods, handbags and similar containers",
  "61": "Articles of apparel and clothing accessories, knitted or crocheted",
  "62": "Articles of apparel and clothing accessories, not knitted or crocheted",
  "64": "Footwear, gaiters and the like; parts of such articles",
  "82": "Tools, implements, cutlery, spoons and forks, of base metal; parts thereof of base metal",
  "94": "Furniture; bedding, mattresses, mattress supports, cushions and similar stuffed furnishings",
};

export function HeroIdentity() {
  const name = useProductStore((s) => s.firmDetails.name);
  const dealsIn = useProductStore((s) => s.firmDetails.deals_in);
  const established = useProductStore((s) => s.firmDetails.established);
  const slug = useProductStore((s) => s.firmDetails.slug);
  const domesticPresence = useProductStore((s) => s.firmDetails.domestic_presence);
  const identityAnchored = useProductStore((s) => s.firmDetails.identity_anchored);
  const globalPresence = useProductStore((s) => s.firmDetails.global_presence);
  const isEditMode = useProductStore((s) => s.isEditMode);
  const { handleFieldSync } = useFieldSync(slug);

  return (
    <div className="space-y-3 max-w-2xl relative z-20">
      {isEditMode ? (
        <h1
          contentEditable
          suppressContentEditableWarning
          className="text-5xl md:text-[4.5rem] font-serif text-[#F9F6EE] tracking-tight uppercase leading-none cursor-text px-1 outline-none transition-all border-b border-white/5 focus:border-[#D4CAA3]"
          onBlur={(e) => void handleFieldSync("name", e.currentTarget.textContent || "")}
        >
          {name || "Your Firm Name"}
        </h1>
      ) : (
        <h1 className="text-5xl md:text-[4.5rem] font-serif text-[#F9F6EE] tracking-tight uppercase leading-none">
          {name || "Your Firm Name"}
        </h1>
      )}

      <div className="flex items-center flex-wrap gap-8 mt-6 mb-6">
        <div className="flex items-baseline">
          <span className="font-sans text-[11px] tracking-wider text-white/40 uppercase mr-3">Core Sector:</span>
          {isEditMode ? (
            <input
              defaultValue={dealsIn}
              className="bg-transparent border-b border-white/5 outline-none font-sans text-base uppercase tracking-wider text-[#F9F6EE] focus:border-[#D4CAA3] transition-colors px-0 min-w-[200px]"
              onBlur={(e) => void handleFieldSync("deals_in", e.target.value)}
            />
          ) : (
            <span className="font-sans text-base text-[#F9F6EE] uppercase tracking-wider">{dealsIn}</span>
          )}
        </div>

        <div className="flex items-center relative">
          <span className="font-sans text-[11px] tracking-wider text-white/40 uppercase mr-3">Customs Chapter:</span>
          <div className="flex items-center gap-3">
            {isEditMode ? (
              <input
                defaultValue={domesticPresence?.customs_chapter || "95"}
                className="bg-transparent border-b border-white/5 outline-none font-sans text-base uppercase tracking-wider text-[#F9F6EE] focus:border-[#D4CAA3] transition-colors px-0 w-16 text-center leading-none"
                onBlur={(e) => void handleFieldSync("customs_chapter", e.target.value)}
              />
            ) : (
              <span className="font-sans text-base text-[#F9F6EE] uppercase tracking-wider leading-none">
                {domesticPresence?.customs_chapter || "95"}
              </span>
            )}

            <TooltipProvider delay={80}>
              <Tooltip>
                <TooltipTrigger render={<span />}>
                  <motion.span
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center justify-center text-white/45 hover:text-zinc-100 transition-colors cursor-help"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </motion.span>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  align="start"
                  sideOffset={10}
                  className="w-72 rounded-sm border border-white/20 bg-[#0A0A0A] p-4 text-[#F9F6EE] shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
                >
                  <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-mono tracking-[0.15em] uppercase text-white/70">
                    <CheckCircle2 className="w-3 h-3" />
                    HS CODE REFERENCE
                  </div>
                  <p className="mb-3 text-sm font-serif leading-relaxed text-[#F9F6EE]">
                    {TARIFF_CHAPTER_REGISTRY[domesticPresence?.customs_chapter || "95"] ||
                      "Chapter details not found. Please verify your HS code classification."}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 mt-4 text-zinc-400 font-sans text-[10px] tracking-[0.18em] uppercase font-medium w-full">
        <span className="text-white font-semibold flex items-center gap-1.5">
          <Globe className="w-3 h-3 text-[#D4CAA3]/60 shrink-0" />
          {Object.keys(globalPresence || {}).length || "10"} Countries
        </span>
        <span className="text-[#D4CAA3]/30 font-normal">•</span>
        <span className="flex items-center gap-1">🇮🇳 India Exporter</span>
        <span className="text-[#D4CAA3]/30 font-normal">•</span>
        <span>{identityAnchored ? "Verified Manufacturer" : "Provisional Exporter"}</span>
        <span className="text-[#D4CAA3]/30 font-normal">•</span>

        {isEditMode ? (
          <span className="flex items-center gap-1">
            <span className="text-[#D4CAA3]/50">EST.</span>
            <input
              defaultValue={String(established || "1975")}
              className="bg-transparent border-b border-white/5 outline-none font-sans text-[10px] tracking-[0.18em] uppercase text-zinc-400 font-medium w-12 text-center focus:border-[#D4CAA3] transition-colors px-0"
              onBlur={(e) => void handleFieldSync("established", e.target.value)}
            />
          </span>
        ) : (
          <span>Est. {established || "1975"}</span>
        )}
        <span className="text-[#D4CAA3]/30 font-normal">•</span>
        {isEditMode ? (
          <span className="flex items-center gap-1">
            <span className="text-[#D4CAA3]/50">MOQ:</span>
            <input
              defaultValue={domesticPresence?.moq || "110 UNITS"}
              className="bg-transparent border-b border-white/5 outline-none font-sans text-[10px] tracking-[0.18em] uppercase text-[#D4CAA3] font-semibold w-24 text-center focus:border-[#D4CAA3] transition-colors px-0"
              onBlur={(e) => void handleFieldSync("moq", e.target.value)}
            />
          </span>
        ) : (
          <span className="text-[#D4CAA3] font-semibold">MOQ: {domesticPresence?.moq || "110 UNITS"}</span>
        )}
      </div>
    </div>
  );
}
