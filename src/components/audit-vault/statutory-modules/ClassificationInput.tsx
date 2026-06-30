import React from "react";
import { ArrowRight } from "lucide-react";

interface Props {
  description: string;
  setDescription: (desc: string) => void;
  isAuditing: boolean;
  handleExecute: () => void;
}

export function ClassificationInput({ description, setDescription, isAuditing, handleExecute }: Props) {
  return (
    <>
      {/* Input Zone */}
      <div className="w-full max-w-3xl bg-[#000000] border border-[#D4CAA3]/10 rounded-none p-6 mb-6 relative group focus-within:border-[#DEFF9A]/40 focus-within:shadow-[0_0_20px_rgba(222,255,154,0.15)] transition-all duration-500">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/20 to-transparent"></div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isAuditing}
          placeholder="Describe the commodity for statutory classification..."
          className="w-full min-h-[100px] bg-transparent text-[#F9F6EE] placeholder-zinc-700 border-none outline-none resize-none font-sans text-base leading-relaxed tracking-wider"
        />
        <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
          <div className="flex gap-2">
            <span className="text-[9px] font-sans tracking-widest text-zinc-600 uppercase border border-zinc-900 px-2 py-0.5">
              SECURE PORTAL
            </span>
          </div>
          
          <button
            onClick={handleExecute}
            disabled={isAuditing || !description.trim()}
            className={`px-8 py-3 font-sans text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 flex items-center gap-3 border ${
              isAuditing || !description.trim()
                ? "border-zinc-800 text-zinc-600 bg-transparent cursor-not-allowed"
                : "border-[#D4CAA3]/50 bg-transparent text-[#D4CAA3] hover:bg-[#D4CAA3] hover:text-[#000000] cursor-pointer shadow-[0_0_15px_rgba(212,202,163,0.05)] hover:shadow-[0_0_25px_rgba(222,255,154,0.25)] focus:shadow-[0_0_25px_rgba(222,255,154,0.25)] focus:border-[#DEFF9A]"
            }`}
          >
            {isAuditing ? "Polling" : "Execute"}
            {!isAuditing && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Search Intelligence & Sports Keywords Section */}
      <div className="w-full max-w-3xl mb-12 flex flex-col items-center">
        <div className="text-center mb-4">
          <h2 className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#DEFF9A] uppercase mb-1">
            SEARCH OPTIMIZATION PROTOCOL
          </h2>
          <p className="text-xs text-zinc-400 font-sans tracking-wide">
            For 100% classification accuracy, use Noun-First descriptions with material specifics.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            "Cricket Bat (English Willow)",
            "Inflatable Football (Synthetic)",
            "Golf Clubs (Complete Set)",
            "Cricket Pad (Professional Grade)"
          ].map((keyword) => (
            <button
              key={keyword}
              onClick={() => setDescription(keyword)}
              className="px-4 py-3 border border-zinc-800 bg-zinc-950/40 text-[10px] font-sans tracking-wider text-zinc-400 hover:text-[#DEFF9A] hover:border-[#DEFF9A]/50 hover:bg-[#DEFF9A]/5 transition-all duration-300 cursor-pointer"
            >
              {keyword}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
