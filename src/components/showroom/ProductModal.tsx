"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ShowroomProduct } from "@/lib/showroom-products";
import { ProductVisual } from "./ProductVisual";

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface ProductModalProps {
  product: ShowroomProduct | null;
  onClose: () => void;
}

// ── SUB-COMPONENTS ────────────────────────────────────────────────────────────
function DataRow({
  label,
  value,
  highlight = false,
  green = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  green?: boolean;
}) {
  return (
    <div
      className="flex justify-between items-baseline py-3 px-2 transition-colors duration-150 hover:bg-[rgba(255,255,255,0.02)]"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "9px",
          letterSpacing: "0.2em",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "12px",
          letterSpacing: "0.1em",
          color: green
            ? "rgba(74,222,128,0.75)"
            : highlight
            ? "rgba(255,255,255,0.80)"
            : "rgba(255,255,255,0.50)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div
      className="mb-1 pb-3"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "9px",
          letterSpacing: "0.28em",
          color: "rgba(255,255,255,0.30)",
        }}
      >
        {children}
      </span>
    </div>
  );
}

// ── MOQ SLIDER ────────────────────────────────────────────────────────────────
function MoqSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="mt-3 mb-1">
      <div className="relative mb-3">
        {/* Track background */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
          style={{ background: "rgba(255,255,255,0.1)" }}
        />
        {/* Track fill */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 h-px"
          style={{
            width: `${pct}%`,
            background: "rgba(255,255,255,0.4)",
          }}
        />
        {/* Input */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full appearance-none bg-transparent cursor-pointer"
          style={{ height: "20px", WebkitAppearance: "none" }}
        />
      </div>
      <div className="flex justify-between">
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {min.toLocaleString()} UNITS
        </span>
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {max.toLocaleString()} UNITS
        </span>
      </div>
    </div>
  );
}

// ── MAIN MODAL ────────────────────────────────────────────────────────────────
export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [moqValue, setMoqValue] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sync MOQ slider value when product changes
  useEffect(() => {
    if (product) {
      setMoqValue(product.commercial?.moq || 100);
      setUploadedFile(null);
      setDragOver(false);
    }
  }, [product]);

  // ESC key handler
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* ── OVERLAY ── */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: "rgba(0,0,0,0.94)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* ── PANEL ── */}
            <motion.div
              key="panel"
              ref={panelRef}
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full overflow-hidden flex flex-col"
              style={{
                maxWidth: "1100px",
                maxHeight: "92vh",
                background: "#0A0A0A",
                border: "none",
                borderRadius: 0,
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.06), 0 48px 96px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              {/* ── TOP BAR ── */}
              <div
                className="flex items-center justify-between px-6 shrink-0"
                style={{
                  height: "56px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    style={{
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "9px",
                      letterSpacing: "0.25em",
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    HINDTRADE AI // PRODUCTION TERMINAL
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400/60 animate-pulse" />
                    <span
                      style={{
                        fontFamily: "var(--font-space-mono)",
                        fontSize: "9px",
                        color: "rgba(255,255,255,0.25)",
                      }}
                    >
                      VERIFIED
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="transition-colors duration-150"
                  style={{
                    fontFamily: "var(--font-space-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.15em",
                    color: "rgba(255,255,255,0.30)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      "rgba(255,255,255,0.7)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      "rgba(255,255,255,0.30)")
                  }
                  aria-label="Close modal"
                >
                  ESC ×
                </button>
              </div>

              {/* ── SPLIT BODY ── */}
              <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
                {/* ── LEFT COLUMN — Visual Anchor ── */}
                <div
                  className="relative flex flex-col items-center justify-center p-8 lg:w-1/2 shrink-0"
                  style={{
                    borderRight: "1px solid rgba(255,255,255,0.05)",
                    minHeight: "300px",
                  }}
                >
                  {/* Overhead Spotlight */}
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                    style={{
                      width: "200px",
                      height: "220px",
                      background:
                        "radial-gradient(ellipse at center top, rgba(255,255,255,0.06), transparent 70%)",
                    }}
                  />

                  {/* Vertical Chapter Label */}
                  <div
                    className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                      transform: "translateY(-50%) rotate(-90deg)",
                      transformOrigin: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-space-mono)",
                        fontSize: "9px",
                        letterSpacing: "0.25em",
                        color: "rgba(255,255,255,0.12)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {product.chapter}
                    </span>
                  </div>

                  {/* Product Image */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                      duration: 5,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }}
                    className="relative z-10 flex items-center justify-center"
                    style={{ width: "280px", height: "280px" }}
                  >
                    <ProductVisual
                      category={(product.productFamily?.toUpperCase() as any) || "FOOTBALL"}
                      size={240}
                      className="drop-shadow-[0_40px_80px_rgba(0,0,0,0.95)]"
                    />
                  </motion.div>

                  {/* Floor line */}
                  <div
                    className="relative z-10 mt-4"
                    style={{
                      width: "220px",
                      height: "1px",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
                    }}
                  />

                  {/* Ellipse reflection */}
                  <div
                    className="relative z-10"
                    style={{
                      width: "140px",
                      height: "12px",
                      marginTop: "4px",
                      background:
                        "radial-gradient(ellipse, rgba(255,255,255,0.04) 0%, transparent 70%)",
                      filter: "blur(4px)",
                    }}
                  />

                  {/* Product Name below floor */}
                  <div className="relative z-10 mt-5 text-center">
                    <h2
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "36px",
                        fontWeight: 300,
                        color: "rgba(255,255,255,0.88)",
                        lineHeight: 1.1,
                      }}
                    >
                      {product.name}
                    </h2>
                    <span
                      className="mt-1 block"
                      style={{
                        fontFamily: "var(--font-space-mono)",
                        fontSize: "10px",
                        letterSpacing: "0.2em",
                        color: "rgba(255,255,255,0.30)",
                      }}
                    >
                      {product.subtitle}
                    </span>
                  </div>
                </div>

                {/* ── RIGHT COLUMN — Data Terminal ── */}
                <div
                  className="flex-1 overflow-y-auto p-8 space-y-6"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor:
                      "rgba(255,255,255,0.1) transparent",
                  }}
                >
                  {/* SECTION 01 — COMPLIANCE */}
                  <div className="p-4" style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.02)" }}>
                    <SectionLabel>01 // COMPLIANCE & CLASSIFICATION</SectionLabel>
                    <DataRow label="HSN CODE" value={product.tradeIntelligence?.hsnCode || "N/A"} highlight />
                    <DataRow label="CHAPTER" value={product.tradeIntelligence?.chapter || "N/A"} />
                    <DataRow
                      label="GLOBAL IMPORT DUTY"
                      value={product.tradeIntelligence?.countryRestrictions?.[0]?.type === "duty" ? "DUTY APPLIES" : "0% (DEFAULT)"}
                    />
                    <DataRow label="CERTIFICATION" value={product.compliance?.certificates?.[0]?.name || "N/A"} />
                    <DataRow label="STATUS" value="VERIFIED ✓" green />
                  </div>

                  {/* SECTION 02 — TECH SPECS */}
                  <div className="p-4">
                    <SectionLabel>02 // TECHNICAL SPECIFICATIONS</SectionLabel>
                    <DataRow label="PRIMARY MATERIAL" value={product.engineering?.primaryMaterial || "N/A"} />
                    <DataRow label="SECONDARY MATERIALS" value={product.engineering?.secondaryMaterials?.join(", ") || "N/A"} />
                    <DataRow label="WEIGHT" value={product.engineering?.weight ? `${product.engineering.weight.value} ${product.engineering.weight.unit}`.toUpperCase() : "N/A"} highlight />
                    <DataRow label="DIMENSIONS" value={product.engineering?.dimensions ? `${product.engineering.dimensions.l}x${product.engineering.dimensions.w}x${product.engineering.dimensions.h} ${product.engineering.dimensions.unit}`.toUpperCase() : "N/A"} />
                    <DataRow label="TOLERANCE" value={product.engineering?.tolerance || "N/A"} />
                  </div>

                  {/* SECTION 03 — LOGISTICS */}
                  <div className="p-4" style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.02)" }}>
                    <SectionLabel>03 // LOGISTICS & ESCROW</SectionLabel>
                    <DataRow
                      label="FACTORY NODE"
                      value={product.manufacturing?.factoryNode || "N/A"}
                      highlight
                    />
                    <DataRow
                      label="FACTORY SLA"
                      value={product.manufacturing?.leadTimeDays?.standard ? `${product.manufacturing.leadTimeDays.standard} DAYS DROP-SHIP` : "N/A"}
                    />
                    <DataRow label="ESCROW MODEL" value={product.commercial?.escrowModel || "N/A"} />
                    <DataRow label="INCOTERMS" value={product.commercial?.incoterms?.[0] || "N/A"} />

                    {/* MOQ Slider */}
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span
                          style={{
                            fontFamily: "var(--font-space-mono)",
                            fontSize: "9px",
                            letterSpacing: "0.2em",
                            color: "rgba(255,255,255,0.35)",
                          }}
                        >
                          ORDER QUANTITY
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-space-mono)",
                            fontSize: "13px",
                            letterSpacing: "0.1em",
                            color: "rgba(255,255,255,0.88)",
                          }}
                        >
                          {moqValue.toLocaleString()} UNITS
                        </span>
                      </div>
                      <MoqSlider
                        min={product.commercial?.moq || 100}
                        max={(product.commercial?.moq || 100) * 10}
                        value={moqValue}
                        onChange={setMoqValue}
                      />
                    </div>
                  </div>

                  {/* SECTION 04 — BRAND SUBMISSION */}
                  <div className="p-4" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.02)" }}>
                    <SectionLabel>04 // BRAND SUBMISSION</SectionLabel>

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
                      className="flex flex-col items-center justify-center gap-2 p-6 mt-3 cursor-pointer transition-all duration-200"
                      style={{
                        border: `1.5px dashed ${
                          dragOver
                            ? "rgba(255,255,255,0.25)"
                            : "rgba(255,255,255,0.1)"
                        }`,
                        background: dragOver
                          ? "rgba(255,255,255,0.02)"
                          : "transparent",
                        borderRadius: 0,
                      }}
                      animate={{ borderColor: dragOver ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)" }}
                    >
                      {uploadedFile ? (
                        <>
                          <span
                            style={{
                              fontFamily: "var(--font-space-mono)",
                              fontSize: "10px",
                              letterSpacing: "0.15em",
                              color: "rgba(74, 222, 128, 0.7)",
                            }}
                          >
                            {uploadedFile}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-space-mono)",
                              fontSize: "9px",
                              letterSpacing: "0.2em",
                              color: "rgba(74, 222, 128, 0.5)",
                            }}
                          >
                            GENERATING 8K RENDER...
                          </span>
                        </>
                      ) : (
                        <>
                          {/* Upload SVG */}
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            style={{ color: "rgba(255,255,255,0.18)" }}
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
                              color: "rgba(255,255,255,0.35)",
                            }}
                          >
                            DROP BRAND IDENTITY
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-space-mono)",
                              fontSize: "9px",
                              letterSpacing: "0.1em",
                              color: "rgba(255,255,255,0.18)",
                              textAlign: "center",
                            }}
                          >
                            .AI / .PNG / .SVG → 8K RENDER & ESCROW QUOTE
                          </span>
                        </>
                      )}
                    </motion.div>

                    {/* CTA Button */}
                    <button
                      className="w-full mt-4 flex items-center justify-center transition-colors duration-200"
                      style={{
                        height: "48px",
                        border: "1px solid rgba(255,255,255,0.10)",
                        borderRadius: 0,
                        background: "transparent",
                        fontFamily: "var(--font-space-mono)",
                        fontSize: "10px",
                        letterSpacing: "0.25em",
                        color: "rgba(255,255,255,0.55)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "rgba(255,255,255,0.05)";
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "rgba(255,255,255,0.88)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "transparent";
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "rgba(255,255,255,0.55)";
                      }}
                    >
                      REQUEST ESCROW QUOTE →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
