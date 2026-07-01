"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Scan } from "lucide-react";

export interface LuxuryAssetViewerProps {
  images: { id: string; url: string; alt: string }[];
  fallbackImage?: string;
}

export function LuxuryAssetViewer({ images, fallbackImage }: LuxuryAssetViewerProps) {
  const [activeImage, setActiveImage] = useState(images[0] || { id: "fallback", url: fallbackImage || "/matte_black_football.png", alt: "Fallback Image" });
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Vanilla JS Mouse Move for Zero-Lag GPU Zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    stageRef.current.style.setProperty("--x", `${x}%`);
    stageRef.current.style.setProperty("--y", `${y}%`);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!stageRef.current || !e.touches[0]) return;
    
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    const y = ((e.touches[0].clientY - rect.top) / rect.height) * 100;

    stageRef.current.style.setProperty("--x", `${x}%`);
    stageRef.current.style.setProperty("--y", `${y}%`);
  };

  return (
    <div className="flex flex-col w-full h-full gap-6">
      {/* ── MAIN STAGE ── */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={(e) => { setIsHovered(true); handleTouchMove(e); }}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => setIsHovered(false)}
        className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 cursor-crosshair group flex-shrink-0"
        style={{
          // Set initial transform origin to center
          "--x": "50%",
          "--y": "50%",
        } as React.CSSProperties}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            {/* Base Image */}
            <Image
              src={activeImage.url}
              alt={activeImage.alt}
              fill
              priority
              className={`object-cover transition-opacity duration-500 ease-out ${isHovered ? "opacity-0" : "opacity-100"}`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* GPU Accelerated Zoom Overlay */}
            <div
              className="absolute inset-0 pointer-events-none transition-transform duration-100 ease-out"
              style={{
                opacity: isHovered ? 1 : 0,
                // Hardware accelerated scale and transform-origin mapped to our CSS variables
                transformOrigin: "var(--x) var(--y)",
                transform: isHovered ? "scale(2.5) translateZ(0)" : "scale(1) translateZ(0)",
                willChange: "transform",
              }}
            >
              <Image
                src={activeImage.url}
                alt={`${activeImage.alt} Zoom`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 200vw, (max-width: 1200px) 100vw, 66vw"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Micro-Interaction: Hover to Inspect Tooltip */}
        <div 
          className={`absolute top-6 left-6 flex items-center gap-2.5 transition-all duration-500 pointer-events-none bg-black/40 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-full ${isHovered ? 'opacity-0 translate-y-[-10px]' : 'opacity-100 translate-y-0'}`}
        >
          <Scan className="w-3.5 h-3.5 text-zinc-400" />
          <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-300 uppercase">
            <span className="hidden md:inline">Hover</span><span className="md:hidden">Hold</span> to inspect 8K texture
          </span>
        </div>
      </div>

      {/* ── THUMBNAIL TRACK ── */}
      {images.length > 1 && (
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img) => {
            const isActive = activeImage.id === img.id;
            return (
              <button
                key={img.id}
                onClick={() => setActiveImage(img)}
                className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-zinc-900 border transition-all duration-300 ease-out flex-shrink-0 group focus:outline-none"
                style={{
                  borderColor: isActive ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.05)",
                }}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  className={`object-cover transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40 group-hover:opacity-80"}`}
                  sizes="96px"
                />
                {isActive && (
                  <motion.div
                    layoutId="activeThumbnailIndicator"
                    className="absolute inset-0 border border-white/40 rounded-xl pointer-events-none"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
