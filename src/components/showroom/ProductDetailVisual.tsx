"use client";

import React from "react";
import { motion } from "framer-motion";
import { LuxuryAssetViewer } from "./LuxuryAssetViewer";
import type { ShowroomProduct } from "@/types/trade-asset";

interface ProductDetailVisualProps {
  product: ShowroomProduct;
}

export const ProductDetailVisual: React.FC<ProductDetailVisualProps> = ({
  product,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full py-12">
      {/* Overhead Spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "300px",
          height: "300px",
          background:
            "radial-gradient(ellipse at center top, rgba(255,255,255,0.06), transparent 70%)",
        }}
      />

      {/* Chapter Label (top-left aligned, vertical) */}
      <div
        className="absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block"
        style={{
          transform: "translateY(-50%) rotate(-90deg)",
          transformOrigin: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.15)",
            whiteSpace: "nowrap",
          }}
        >
          {product.chapter}
        </span>
      </div>

      {/* Product Image centerpiece with float */}
      <motion.div
        animate={{ y: [0, -24, 0] }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="relative z-10 flex items-center justify-center"
      >
        <div className="w-[300px] md:w-[400px]">
          <LuxuryAssetViewer 
            images={
              (product.images?.length ? product.images : ["/matte_black_football.png"]).map((url, i) => ({
                id: i.toString(),
                url,
                alt: `${product.name} Variant ${i + 1}`
              }))
            } 
          />
        </div>
      </motion.div>

      {/* Floor line */}
      <div
        className="relative z-10 mt-8"
        style={{
          width: "320px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
        }}
      />

      {/* Ellipse reflection */}
      <div
        className="relative z-10"
        style={{
          width: "200px",
          height: "16px",
          marginTop: "6px",
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)",
          filter: "blur(6px)",
        }}
      />

      {/* Under-floor titles */}
      <div className="relative z-10 mt-8 text-center px-4">
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(40px, 5vw, 64px)",
            fontWeight: 300,
            color: "#FFFFFF",
            lineHeight: 1.1,
            letterSpacing: "0.02em",
          }}
        >
          {product.name}
        </h1>
        <span
          className="mt-2 block"
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "11px",
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.40)",
          }}
        >
          {product.subtitle}
        </span>
      </div>
    </div>
  );
};
