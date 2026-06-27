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
import type { ShowroomProduct } from "@/lib/showroom-products";
import { ProductVisual } from "./ProductVisual";

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface ShowroomGridProps {
  products: ShowroomProduct[];
  onSelectProduct?: (product: ShowroomProduct) => void;
}

// ── GLASS DISPLAY CASE CARD ───────────────────────────────────────────────────
function GlassCard({
  product,
  index,
  onSelect,
}: {
  product: ShowroomProduct;
  index: number;
  onSelect?: (p: ShowroomProduct) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-80px" });
  const router = useRouter();

  // ── 3D Tilt ──
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  // ── Dynamic Glare ──
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(30);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width; // 0→1
      const ny = (e.clientY - rect.top) / rect.height;
      mouseX.set(nx * 2 - 1); // -1→1
      mouseY.set(ny * 2 - 1);
      setGlareX(nx * 100);
      setGlareY(ny * 100);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setGlareX(50);
    setGlareY(30);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative cursor-pointer group"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          if (onSelect) onSelect(product);
          router.push(`/showroom/${product.id}`);
        }}
        whileHover={{ borderColor: "rgba(255,255,255,0.14)" }}
        transition={{ duration: 0.3 }}
        aria-label={`Open ${product.name} detail`}
      >
        {/* ── Card Shell ── */}
        <div
          className="relative overflow-hidden flex flex-col"
          style={{
            height: "540px",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 0,
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.08), inset -1px 0 0 rgba(255,255,255,0.03), 0 32px 64px rgba(0,0,0,0.7)",
          }}
        >
          {/* ── Dynamic Glare ── */}
          <div
            className="absolute inset-0 pointer-events-none z-30"
            style={{
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.05), transparent 60%)`,
            }}
          />

          {/* ── Overhead Spotlight ── */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-20"
            style={{
              width: "120px",
              height: "180px",
              background:
                "radial-gradient(ellipse at center top, rgba(255,255,255,0.06), transparent 70%)",
            }}
          />

          {/* ── TOP LABELS ── */}
          <div className="absolute top-5 left-5 right-5 z-20 flex justify-between items-start">
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.25em",
                color: "rgba(255,255,255,0.18)",
              }}
            >
              {product.tier}
            </span>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.18)",
              }}
            >
              {product.hsnCode}
            </span>
          </div>

          {/* ── PRODUCT IMAGE (CENTER) ── */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: index * 0.4,
              }}
              className="relative w-48 h-48 flex items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="w-full h-full flex items-center justify-center"
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <ProductVisual
                  category={(product.productFamily?.toUpperCase() as any) || "FOOTBALL"}
                  size={180}
                  className="drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] drop-shadow-[0_0_30px_rgba(255,255,255,0.04)]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* ── FLOOR SHADOW (ellipse below product) ── */}
          <div
            className="absolute z-10"
            style={{
              bottom: "140px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "120px",
              height: "16px",
              background:
                "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 70%)",
              filter: "blur(8px)",
              opacity: 0.6,
            }}
          />

          {/* ── BOTTOM GRADIENT OVERLAY ── */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 flex flex-col justify-end p-5"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.7) 40%, transparent 100%)",
              paddingTop: "60px",
            }}
          >
            {/* Chapter Classification */}
            <span
              className="mb-2"
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.18)",
              }}
            >
              {product.chapter}
            </span>

            {/* Product name */}
            <h3
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "22px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.1,
              }}
            >
              {product.name}
            </h3>

            {/* Subtitle */}
            <span
              className="mt-1 mb-4"
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              {product.subtitle}
            </span>

            {/* Data row */}
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <span
                  style={{
                    fontFamily: "var(--font-space-mono)",
                    fontSize: "9px",
                    color: "rgba(255,255,255,0.35)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {product.weight}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-space-mono)",
                    fontSize: "9px",
                    color: "rgba(255,255,255,0.35)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {product.sla}
                </span>
              </div>

              {/* Cert badge */}
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "9px",
                  color: "rgba(255,255,255,0.40)",
                  letterSpacing: "0.1em",
                }}
              >
                {product.grade}
              </span>
            </div>

            {/* Arrow indicator (hover reveal) */}
            <div className="flex justify-end mt-4">
              <motion.div
                className="flex items-center justify-center"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                style={{
                  width: "28px",
                  height: "28px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 0,
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "12px",
                }}
              >
                ↗
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── GRID COMPONENT ────────────────────────────────────────────────────────────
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
