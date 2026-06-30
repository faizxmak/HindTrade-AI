"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Scan, Maximize2, RotateCcw } from "lucide-react";
import { clsx } from "clsx";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface ProductVariant {
  id: string;
  name: string;
  hex: string;
  url: string;
  blurDataURL?: string;
}

export interface ProductVariantEngineProps {
  /** Array of variants. Falls back to defaults if not provided. */
  variants?: ProductVariant[];
  /** Optional class for the outer wrapper */
  className?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// DEFAULTS (matches your two 8K assets + fills remaining slots with fallbacks)
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_VARIANTS: ProductVariant[] = [
  {
    id: "stealth-black",
    name: "Belco Matte Black",
    hex: "#121212",
    url: "/belco-black-8k.png",
  },
  {
    id: "belco-pro-blue",
    name: "Belco Pro Classic",
    hex: "#1D4ED8", // Blue for swatch
    url: "/belco-pro-blue.png",
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// EASING
// ─────────────────────────────────────────────────────────────────────────────

const LUXURY_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function ProductVariantEngine({
  variants,
  className,
}: ProductVariantEngineProps) {
  const resolvedVariants = variants?.length ? variants : DEFAULT_VARIANTS;

  const [activeVariant, setActiveVariant] = useState<ProductVariant>(
    resolvedVariants[0]
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isZoomLocked, setIsZoomLocked] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  // Preload all variant images on mount to prevent flash-on-switch
  useEffect(() => {
    resolvedVariants.forEach((v) => {
      const img = new window.Image();
      img.src = v.url;
    });
  }, [resolvedVariants]);

  // Auto-change variants every 3.5s if not hovered
  useEffect(() => {
    if (isHovered || resolvedVariants.length <= 1) return;
    
    const timer = setInterval(() => {
      setActiveVariant(prev => {
        const idx = resolvedVariants.findIndex(v => v.id === prev.id);
        const next = (idx + 1) % resolvedVariants.length;
        return resolvedVariants[next];
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [isHovered, resolvedVariants]);

  // ── GPU-ACCELERATED MOUSE/TOUCH (zero React renders) ──────────────────────
  const handlePointerMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!stageRef.current || isZoomLocked) return;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        if (!stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        stageRef.current.style.setProperty("--x", `${x}%`);
        stageRef.current.style.setProperty("--y", `${y}%`);
      });
    },
    [isZoomLocked]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => handlePointerMove(e.clientX, e.clientY),
    [handlePointerMove]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    [handlePointerMove]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className={clsx("flex flex-col w-full gap-6", className)}>
      {/* ── MAIN STAGE ──────────────────────────────────────────────────── */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          setActiveVariant(prev => {
            const idx = resolvedVariants.findIndex(v => v.id === prev.id);
            const next = (idx + 1) % resolvedVariants.length;
            return resolvedVariants[next];
          });
        }}
        onTouchStart={(e) => {
          setIsHovered(true);
          if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseLeave}
        className={clsx(
          "relative w-full overflow-hidden rounded-2xl bg-[#0A0A0A] border border-white/[0.07] cursor-crosshair",
          isHovered ? "touch-none" : "touch-pan-y"
        )}
        style={
          {
            "--x": "50%",
            "--y": "50%",
            aspectRatio: "1 / 1",
          } as React.CSSProperties
        }
      >
        {/* ── CROSSFADE LAYER ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVariant.id}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="absolute inset-0"
          >
            {/* ── BASE IMAGE ──────────────────────────────────────────── */}
            <Image
              src={activeVariant.url}
              alt={activeVariant.name}
              fill
              priority
              quality={100}
              unoptimized={true}
              placeholder={
                activeVariant.blurDataURL ? "blur" : "empty"
              }
              blurDataURL={activeVariant.blurDataURL}
              className={clsx(
                "object-cover transition-opacity duration-300 ease-out",
                isHovered && !isZoomLocked ? "opacity-0" : "opacity-100"
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1400px) 55vw, 700px"
            />

            {/* ── GPU ZOOM OVERLAY ────────────────────────────────────── */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: isHovered && !isZoomLocked ? 1 : 0,
                transformOrigin: "var(--x) var(--y)",
                transform:
                  isHovered && !isZoomLocked
                    ? "scale(2.8) translateZ(0)"
                    : "scale(1) translateZ(0)",
                transition: "transform 80ms linear, opacity 150ms ease",
                willChange: "transform, opacity",
              }}
            >
              <Image
                src={activeVariant.url}
                alt={`${activeVariant.name} zoom`}
                fill
                priority
                quality={100}
                unoptimized={true}
                className="object-cover"
                sizes="(max-width: 768px) 250vw, 180vw"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── CORNER BADGES ───────────────────────────────────────────── */}
        {/* Top-left: label */}
        <div
          className={clsx(
            "absolute top-5 left-5 z-20 flex items-center gap-2 pointer-events-none",
            "bg-black/50 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5",
            "transition-all duration-500",
            isHovered ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
          )}
        >
          <Scan className="w-3 h-3 text-zinc-400" />
          <span className="font-mono text-[9px] tracking-[0.18em] text-zinc-400 uppercase">
            8K · Hover to Inspect
          </span>
        </div>

        {/* Top-right: active variant name badge */}
        <motion.div
          key={activeVariant.id + "-badge"}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: LUXURY_EASE }}
          className="absolute top-5 right-5 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5"
        >
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: activeVariant.hex, boxShadow: `0 0 8px ${activeVariant.hex}88` }}
          />
          <span className="font-mono text-[9px] tracking-[0.15em] text-zinc-300 uppercase">
            {activeVariant.name}
          </span>
        </motion.div>

        {/* Bottom-right: zoom-lock & reset */}
        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
          <button
            onClick={() => setIsZoomLocked((v) => !v)}
            className={clsx(
              "w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300",
              "bg-black/60 backdrop-blur-sm",
              isZoomLocked
                ? "border-white/60 text-white"
                : "border-white/10 text-zinc-500 hover:border-white/30 hover:text-zinc-300"
            )}
            title={isZoomLocked ? "Unlock zoom" : "Lock zoom"}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          {isZoomLocked && (
            <button
              onClick={() => setIsZoomLocked(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 bg-black/60 backdrop-blur-sm text-zinc-400 hover:text-white transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* ── CUSTOMIZATION INDICATOR (Only shows for Belco Pro Classic) ── */}
        <div
          className={clsx(
            "absolute top-[55%] left-1/2 z-20 pointer-events-none flex items-center transition-all duration-700 ease-out",
            isHovered ? "opacity-0 scale-95" : "opacity-100 scale-100",
            (activeVariant.id === "belco-pro-blue") ? "translate-x-0" : "translate-x-[-20px] opacity-0"
          )}
        >
          {/* Connecting Line */}
          <div className="w-[120px] md:w-[160px] h-[1px] bg-gradient-to-r from-white/0 via-white/50 to-white/100 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          {/* Label Box */}
          <div className="flex flex-col ml-3">
            <span className="font-mono text-[9px] tracking-[0.25em] text-white font-bold uppercase shadow-black drop-shadow-md">
              Customize
            </span>
            <span className="font-sans text-[11px] text-white/80 tracking-wide mt-0.5 shadow-black drop-shadow-md">
              Your brand legacy here
            </span>
          </div>
        </div>

        {/* ── VIGNETTE OVERLAY ────────────────────────────────────────── */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>

      {/* ── VARIANT SELECTOR ────────────────────────────────────────────── */}
      {resolvedVariants.length > 1 && (
        <div className="flex items-center gap-5">
          {/* Label */}
          <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-600 uppercase flex-shrink-0">
            Colorway
          </span>
          <div className="flex items-center gap-3">
            {resolvedVariants.map((variant) => {
              const isActive = activeVariant.id === variant.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => setActiveVariant(variant)}
                  className="relative w-11 h-11 flex items-center justify-center focus:outline-none flex-shrink-0 group"
                  title={variant.name}
                  aria-label={`Select ${variant.name} variant`}
                >
                  {/* Outer ring — shared layout animation */}
                  {isActive && (
                    <motion.div
                      layoutId="variantRing"
                      className="absolute inset-1 rounded-full border border-white/70"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 28,
                      }}
                    />
                  )}
                  {/* Swatch */}
                  <div
                    className={clsx(
                      "w-7 h-7 rounded-full transition-transform duration-200 relative z-10",
                      !isActive && "group-hover:scale-110",
                      variant.hex === "#F3F4F6" &&
                        "border border-white/20"
                    )}
                    style={{ backgroundColor: variant.hex }}
                  />
                </button>
              );
            })}
          </div>

          {/* Variant name label (animated) */}
          <AnimatePresence mode="wait">
            <motion.span
              key={activeVariant.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="font-mono text-[10px] tracking-[0.15em] text-zinc-400 uppercase"
            >
              {activeVariant.name}
            </motion.span>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
