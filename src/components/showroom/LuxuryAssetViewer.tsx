"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export interface LuxuryAssetViewerProps {
  images: { id: string; url: string; alt: string }[];
  fallbackImage?: string;
}

export function LuxuryAssetViewer({ images, fallbackImage }: LuxuryAssetViewerProps) {
  const [activeImage, setActiveImage] = useState(images[0] || { id: "fallback", url: fallbackImage || "/matte_black_football.png", alt: "Fallback Image" });

  return (
    <div className="flex flex-col w-full h-full gap-6">
      {/* ── MAIN STAGE ── */}
      <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 flex-shrink-0">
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
              className="object-cover transition-opacity duration-500 ease-out opacity-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </AnimatePresence>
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
