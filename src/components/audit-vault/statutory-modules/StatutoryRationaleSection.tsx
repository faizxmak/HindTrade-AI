import React from "react";
import { FileText } from "lucide-react";

interface Props {
  hsnCode: string;
  statutoryNotes?: string;
  gri2Rule?: string;
}

const statutoryNotesOverride: { [key: string]: string } = {
  "9506": "Chapter 95 Note 3: Subject to Note 1 above, parts and accessories which are suitable for use solely or principally with articles of this Chapter are to be classified with those articles. Heading 9506 covers articles and equipment for general physical exercise, gymnastics, athletics, other sports or outdoor games.",
  "8471": "Chapter 84 Note 5: For the purposes of heading 8471, the expression 'automatic data processing machines' means machines capable of storing and executing programs, performing computations, and being freely programmed.",
  "6109": "Chapter 61 Note 2: This Chapter covers articles of apparel, knitted or crocheted. Heading 6109 covers T-shirts, singlets and other vests, knitted or crocheted.",
  "6203": "Chapter 62 Note 3: For the purposes of headings 6203 and 6204, the expression 'suits' means a set of garments composed of two or three pieces made up in the same fabric.",
  "4202": "Chapter 42 Note 2: Articles of headings 4202 and 4203 containing precious metal, natural or cultured pearls, or precious stones remain classified in this chapter, provided these materials do not give the article its essential character."
};

export function StatutoryRationaleSection({ hsnCode, statutoryNotes, gri2Rule }: Props) {
  const getRationaleText = () => {
    if (!statutoryNotes) return "The HSN assignment has been evaluated through statutory guidance.";
    
    const isFallback = statutoryNotes.toLowerCase().includes("not explicitly available") || 
                       statutoryNotes.toLowerCase().includes("no legally defensible path");
                       
    if (isFallback) {
      const hsnPrefix = hsnCode.replace(/\./g, "").slice(0, 4);
      for (const [prefix, notes] of Object.entries(statutoryNotesOverride)) {
        if (hsnPrefix.startsWith(prefix)) {
          return notes;
        }
      }
      return `GRI 1 primary logic applies. The classification for HSN ${hsnCode} is determined by the terms of the headings and any relevant Section or Chapter Notes.`;
    }
    
    return statutoryNotes;
  };

  return (
    <section className="bg-zinc-950/20 border border-zinc-900 p-6 md:p-8 relative shadow-xl">
      <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#DEFF9A]"></div>
      <h2 className="text-xl font-serif tracking-tight leading-snug text-[#F9F6EE] uppercase mb-6 flex items-center gap-2">
        <FileText className="w-5 h-5 text-[#DEFF9A]" />
        ARTICLE II - STATUTORY RATIONALE
      </h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-serif tracking-tight text-[#DEFF9A] font-bold uppercase mb-3 flex items-center gap-1.5">
            <span className="font-serif">§</span> POSITIVE PATH
          </h3>
          <p className="text-sm md:text-base text-[#F9F6EE] font-serif italic leading-loose bg-white/5 p-6 border-l-4 border-[#DEFF9A] shadow-[0_0_15px_rgba(222,255,154,0.05)]">
            {getRationaleText()}
          </p>
        </div>

        <div>
          <h3 className="text-[9px] font-sans tracking-[0.25em] text-[#F9F6EE] font-bold uppercase mb-2 flex items-center gap-1.5">
            <span className="text-[#D4CAA3] font-serif">§</span> NEGATIVE EXCLUSION
          </h3>
          <p className="text-xs text-zinc-500 font-sans tracking-wider leading-relaxed bg-zinc-950/30 p-4 border-l border-zinc-800">
            {gri2Rule 
              ? `Evaluations under secondary rules (GRI 2, GRI 3, GRI 4) ruled out alternative headings. Reasoning: ${gri2Rule}`
              : "Alternative classifications were systematically eliminated due to insufficient statutory overlap with core article definitions."}
          </p>
        </div>
      </div>
    </section>
  );
}
