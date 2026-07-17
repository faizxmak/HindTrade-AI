"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface BentoCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  bgImage?: string;
  isFeaturedAsset?: boolean;
}

export function BentoCard({ children, className = "", bgImage, isFeaturedAsset, ...props }: BentoCardProps) {
  return (
    <motion.div
      className={`bg-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl relative overflow-hidden group hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 flex flex-col ${className}`}
      {...props}
    >
      {/* Tech Accent: Subtle Grid or Gradient */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none transition-opacity duration-500 group-hover:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)' , backgroundSize: '24px 24px' }} />
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#D4CAA3]/5 blur-[80px] rounded-full pointer-events-none group-hover:bg-[#D4CAA3]/10 transition-colors duration-500" />
      
      {/* Featured Asset Styling */}
      {isFeaturedAsset && bgImage && (
        <div 
          className="absolute inset-y-0 right-0 w-2/3 pointer-events-none"
          style={{ 
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage: "linear-gradient(to right, transparent, black 80%)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 80%)",
          }}
        />
      )}
      
      {/* Content wrapper */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
