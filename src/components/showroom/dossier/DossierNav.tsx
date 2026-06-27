"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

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
    <nav className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-10 border-r border-white/[0.05] flex flex-col gap-0.5 pr-0">
      <div className="font-sans text-[10px] font-medium tracking-[0.1em] text-zinc-600 uppercase px-6 mb-4">
        Dossier Modules
      </div>
      {DOSSIER_MODULES.map((mod) => {
        const isActive = activeId === mod.id;
        return (
          <button
            key={mod.id}
            onClick={() => scrollTo(mod.id)}
            className={`group relative w-full text-left transition-all duration-150 ${
              isActive 
                ? "text-white border-l-2 border-white pl-4 bg-white/[0.02] py-2 font-bold" 
                : "text-zinc-600 border-l-2 border-transparent pl-4 py-2 hover:text-zinc-400"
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
                className={`font-sans text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  isActive ? "text-white font-bold" : "text-zinc-500 group-hover:text-zinc-400 font-medium"
                }`}
              >
                {mod.label}
              </span>
            </div>
          </button>
        );
      })}

      {/* Bottom: system info */}
      <div className="mt-auto pt-6 px-6 border-t border-white/[0.04]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-[0.1em] font-medium">System Live</span>
          </div>
          <div className="font-sans text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
            Trade Dossier v3.0
          </div>
        </div>
      </div>
    </nav>
  );
}
