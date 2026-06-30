"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";
import { useRouter } from "next/navigation";
import type { ShowroomProduct } from "@/types/trade-asset";

import { GlassCard } from "./cards/GlassCard";

// ── GRID COMPONENT ────────────────────────────────────────────────────────────
// ── TYPES ─────────────────────────────────────────────────────────────────────
interface ShowroomGridProps {
  products: ShowroomProduct[];
  onSelectProduct?: (product: ShowroomProduct) => void;
}

export default function ShowroomGrid({
  products,
  onSelectProduct,
}: ShowroomGridProps) {
  if (products.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-32 gap-3">
        <p
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "32px",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.40)",
          }}
        >
          No products found.
        </p>
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "10px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.18)",
          }}
        >
          ADJUST FILTERS ABOVE
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product, i) => (
        <GlassCard
          key={product.id}
          product={product}
          index={i}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
}
