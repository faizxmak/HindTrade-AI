"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import { useChatStore } from "@/store/chat-store";

export const DOSSIER_MODULES = [
  { id: "module-01", number: "01", label: "Industrial Identity" },
  { id: "module-02", number: "02", label: "Engineering" },
  { id: "module-03", number: "03", label: "Trade Intelligence" },
  { id: "module-04", number: "04", label: "Manufacturing" },
  { id: "module-05", number: "05", label: "Compliance" },
  { id: "module-06", number: "06", label: "Commercial" },
  { id: "module-07", number: "07", label: "Logistics" },
  { id: "module-08", number: "08", label: "Trade Passport" },
  { id: "module-09", number: "09", label: "Mfr. Capability" },
  { id: "module-10", number: "10", label: "AI Layer" },
] as const;

export function DossierNav() {
  const [activeId, setActiveId] = useState<string>("module-01");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    DOSSIER_MODULES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:py-10 lg:border-r border-white/[0.05] flex flex-row lg:flex-col gap-2 lg:gap-0.5 px-4 lg:px-0 py-4 lg:pr-0 overflow-x-auto hide-scrollbar z-40 bg-[#050505] lg:bg-transparent transform-gpu touch-pan-x scroll-smooth shadow-md shadow-black/20">
      <div className="hidden lg:block font-sans text-[10px] font-medium tracking-[0.1em] text-zinc-600 uppercase px-6 mb-4">
        Dossier Modules
      </div>
      {DOSSIER_MODULES.map((mod) => {
        const isActive = activeId === mod.id;
        return (
          <button
            key={mod.id}
            onClick={() => scrollTo(mod.id)}
            className={`group relative flex-shrink-0 lg:w-full text-left transition-all duration-150 rounded-full lg:rounded-none px-4 lg:px-0 ${
              isActive 
                ? "text-white lg:border-l-2 lg:border-white lg:pl-4 bg-white/10 lg:bg-white/[0.02] py-2 font-bold" 
                : "text-zinc-600 border border-white/5 lg:border-none lg:border-l-2 lg:border-transparent lg:pl-4 py-2 hover:text-zinc-400 bg-white/[0.02] lg:bg-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`font-sans text-[11px] transition-colors w-5 ${
                  isActive ? "text-white font-bold" : "text-zinc-600 group-hover:text-zinc-400 font-medium"
                }`}
              >
                {mod.number}
              </span>
              <span
                className={`font-sans text-[11px] uppercase tracking-[0.1em] transition-colors whitespace-nowrap ${
                  isActive ? "text-white font-bold" : "text-zinc-500 group-hover:text-zinc-400 font-medium"
                }`}
              >
                {mod.label}
              </span>
            </div>
          </button>
        );
      })}

      {/* Bottom: system info (Hidden on mobile) */}
      <div className="hidden lg:flex flex-col mt-auto pt-6 px-4 gap-4 border-t border-white/[0.04]">
        <button
          onClick={() => useChatStore.getState().setOpen(true, "Hi, I need assistance with this dossier.")}
          className="w-full flex items-center justify-center gap-2 bg-zinc-950/80 text-[#D4CAA3] hover:text-[#F9F6EE] hover:bg-[#D4CAA3]/20 border border-[#D4CAA3]/30 hover:border-[#D4CAA3]/50 transition-all duration-300 py-3 rounded-md shadow-[0_0_20px_rgba(212,202,163,0.15)] hover:shadow-[0_0_30px_rgba(212,202,163,0.3)] backdrop-blur-md"
        >
          <Bot size={16} />
          <span className="font-sans text-[11px] font-bold uppercase tracking-widest">Ask Agent Ekayan</span>
        </button>

        <div className="space-y-1.5 px-2 pb-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="font-sans text-[10px] text-zinc-400 uppercase tracking-[0.1em] font-medium">Neural Link Active</span>
          </div>
          <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
            Trade Dossier v3.0
          </div>
        </div>
      </div>
    </nav>
  );
}
