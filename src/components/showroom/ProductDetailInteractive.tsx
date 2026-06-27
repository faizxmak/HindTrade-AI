"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { ShowroomProduct } from "@/lib/showroom-products";

interface ProductDetailInteractiveProps {
  product: ShowroomProduct;
}

export const ProductDetailInteractive: React.FC<ProductDetailInteractiveProps> = ({
  product,
}) => {
  const moqMin = product.commercial?.moq || 100;
  const moqMax = moqMin * 10;
  const [moqValue, setMoqValue] = useState(moqMin);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Base unit prices in INR
  const basePrices: Record<string, number> = {
    FOOTBALL: 850,
    TENNIS: 180,
    CRICKET: 650,
    BADMINTON: 220,
    PICKLEBALL: 1850,
    APPAREL: 420,
  };

  const productCategoryKey = product.productFamily?.toUpperCase() || "";
  const basePrice = basePrices[productCategoryKey] || 500;
  
  // Calculate discount: up to 20% discount at maximum order size
  const rangeFraction = (moqValue - moqMin) / Math.max(1, moqMax - moqMin);
  const discountMultiplier = 1.0 - 0.2 * rangeFraction;
  const unitPrice = Math.round(basePrice * discountMultiplier);
  const totalValue = moqValue * unitPrice;

  return (
    <div className="space-y-6">
      {/* SECTION 04 — MOQ VOLUME CALCULATOR */}
      <div
        className="p-6"
        style={{
          background: "rgba(255,255,255,0.01)",
          border: "1px solid rgba(255,255,255,0.02)",
        }}
      >
        {/* Section label */}
        <div className="mb-4 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.30)",
            }}
            className="uppercase"
          >
            04 // MOQ & FOB VOLUME CALCULATOR
          </span>
        </div>

        {/* MOQ Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              VOLUME REQUIRED
            </span>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "14px",
                letterSpacing: "0.1em",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            >
              {moqValue.toLocaleString()} UNITS
            </span>
          </div>

          <div className="relative pt-2">
            {/* Track background */}
            <div
              className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
              style={{ background: "rgba(255,255,255,0.1)" }}
            />
            {/* Track fill */}
            <div
              className="absolute top-1/2 -translate-y-1/2 left-0 h-px"
              style={{
                width: `${((moqValue - moqMin) / Math.max(1, moqMax - moqMin)) * 100}%`,
                background: "rgba(255,255,255,0.5)",
              }}
            />
            <input
              type="range"
              min={moqMin}
              max={moqMax}
              value={moqValue}
              onChange={(e) => setMoqValue(Number(e.target.value))}
              className="relative w-full appearance-none bg-transparent cursor-pointer"
              style={{ height: "24px", WebkitAppearance: "none" }}
            />
          </div>

          <div className="flex justify-between font-mono text-[9px] text-white/20">
            <span>MIN: {moqMin.toLocaleString()} UNITS</span>
            <span>MAX: {moqMax.toLocaleString()} UNITS</span>
          </div>

          {/* Pricing readout details */}
          <div className="pt-4 mt-2 border-t border-white/5 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-mono text-white/40">FOB UNIT ESTIMATE</span>
              <span className="font-mono text-white/80">
                ₹{unitPrice.toLocaleString()}{" "}
                {rangeFraction > 0.05 && (
                  <span className="text-green-400 text-[10px] ml-1">
                    (-{Math.round(20 * rangeFraction)}% VOL DISCOUNT)
                  </span>
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-mono text-white/40">TOTAL FOB CONTRACT</span>
              <span className="font-mono text-[#C9A84C] font-semibold">
                ₹{totalValue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 05 — BRAND CUSTOMISATION */}
      <div
        className="p-6"
        style={{
          background: "rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.02)",
        }}
      >
        <div className="mb-4 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.30)",
            }}
            className="uppercase"
          >
            05 // BRAND IDENTITY & VECTOR INGEST
          </span>
        </div>

        {/* Dropzone */}
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file) setUploadedFile(file.name);
          }}
          className="flex flex-col items-center justify-center gap-2 p-6 cursor-pointer transition-all duration-200"
          style={{
            border: `1.5px dashed ${
              dragOver ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"
            }`,
            background: dragOver ? "rgba(255,255,255,0.02)" : "transparent",
            borderRadius: 0,
          }}
          animate={{
            borderColor: dragOver ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)",
          }}
        >
          {uploadedFile ? (
            <div className="text-center space-y-1">
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  color: "rgba(74, 222, 128, 0.8)",
                }}
                className="block"
              >
                ✓ {uploadedFile}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "rgba(74, 222, 128, 0.5)",
                }}
              >
                VECTOR UPLOADED // PREPARING 3D PRINT MATCH...
              </span>
            </div>
          ) : (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                <path
                  d="M10 13V3M10 3L6 7M10 3L14 7"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 16H17"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                DROP LOGO IDENTITY
              </span>
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "8px",
                  letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.2)",
                  textAlign: "center",
                }}
              >
                .AI / .SVG / .EPS SUPPORTED FOR CUSTOM GRAPHIC
              </span>
            </>
          )}
        </motion.div>
      </div>

      {/* Sticky Bottom CTA Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 h-20 bg-black/90 backdrop-blur border-t border-white/10 z-50 px-6 md:px-12 flex items-center justify-between"
      >
        <div className="flex flex-col">
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "8px",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            SOVEREIGN ESCROW SETUP
          </span>
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "14px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            ₹4,999 <span className="text-[10px] text-white/40 font-normal">/ MONTH (TRADE OS ACCESS)</span>
          </span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => alert(`Escrow quote requested for ${moqValue} units of ${product.name}.`)}
            className="px-6 h-12 flex items-center justify-center transition-all bg-white text-black font-mono text-[10px] tracking-[0.2em] hover:bg-neutral-200"
            style={{ borderRadius: 0 }}
          >
            REQUEST ESCROW QUOTE →
          </button>
          
          <a
            href={`https://wa.me/919999999999?text=Hi, I am interested in placing an order for ${moqValue} units of ${product.name} (${product.id}) via HindTrade AI.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 h-12 flex items-center justify-center border border-white/20 text-white/80 hover:text-white hover:border-white transition-all font-mono text-[10px] tracking-[0.2em]"
            style={{ borderRadius: 0 }}
          >
            WHATSAPP US ↗
          </a>
        </div>
      </div>
    </div>
  );
};
