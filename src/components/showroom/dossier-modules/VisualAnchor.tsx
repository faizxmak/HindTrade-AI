import { motion } from "framer-motion";
import type { ShowroomProduct } from "@/types/trade-asset";
import { LuxuryAssetViewer } from "../LuxuryAssetViewer";

export function VisualAnchor({ product }: { product: ShowroomProduct }) {
  return (
    <div
      className="relative flex flex-col items-center justify-center p-8 lg:w-1/2 shrink-0"
      style={{
        borderRight: "1px solid rgba(255,255,255,0.05)",
        minHeight: "300px",
      }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "200px",
          height: "220px",
          background: "radial-gradient(ellipse at center top, rgba(255,255,255,0.06), transparent 70%)",
        }}
      />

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

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="relative z-10 flex items-center justify-center w-full h-full"
        style={{ width: "280px", height: "280px" }}
      >
        <LuxuryAssetViewer 
          images={
            (product.images?.length ? product.images : ["/matte_black_football.png"]).map((url, i) => ({
              id: i.toString(),
              url,
              alt: `${product.name} Variant ${i + 1}`
            }))
          } 
        />
      </motion.div>

      <div
        className="relative z-10 mt-4"
        style={{
          width: "220px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />

      <div
        className="relative z-10"
        style={{
          width: "140px",
          height: "12px",
          marginTop: "4px",
          background: "radial-gradient(ellipse, rgba(255,255,255,0.04) 0%, transparent 70%)",
          filter: "blur(4px)",
        }}
      />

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
  );
}
