"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface BentoCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  bgImage?: string;
}

export function BentoCard({ children, className = "", bgImage, ...props }: BentoCardProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-xl bg-[#111111] border border-white/5 flex flex-col group transition-all duration-500 hover:border-[#D4CAA3]/30 hover:shadow-[0_0_30px_rgba(212,202,163,0.05)] ${className}`}
      {...props}
    >
      {/* Optional faint background texture overlay */}
      {bgImage && (
        <>
          <div 
            className="absolute inset-0 w-full h-full transition-transform duration-1000 scale-[1.05] group-hover:scale-[1.08] pointer-events-none opacity-40 group-hover:opacity-60 blur-sm"
            style={{ 
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          {/* Upgraded gradient mask to ensure text remains highly readable while image pops */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/20 pointer-events-none transition-opacity duration-1000" />
        </>
      )}
      
      {/* Content wrapper relative to stay above the bg Image */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
