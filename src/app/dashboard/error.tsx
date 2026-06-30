"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Dashboard Global Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div
          className="relative overflow-hidden flex flex-col p-8 items-center text-center"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), inset -1px 0 0 rgba(255,255,255,0.03), 0 32px 64px rgba(0,0,0,0.7)",
          }}
        >
          {/* Subtle top glare */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: "120px",
              height: "180px",
              background: "radial-gradient(ellipse at center top, rgba(255,0,0,0.15), transparent 70%)",
            }}
          />

          <AlertTriangle className="w-12 h-12 text-red-500/80 mb-6" />

          <h2
            className="mb-2"
            style={{
              fontFamily: "var(--font-space-mono, monospace)",
              fontSize: "12px",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.4)",
              textTransform: "uppercase",
            }}
          >
            System Interrupted
          </h2>
          
          <h3
            className="mb-6"
            style={{
              fontFamily: "var(--font-cormorant, serif)",
              fontSize: "24px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.2,
            }}
          >
            Security Token or Runtime Error
          </h3>

          <p className="text-sm text-white/30 mb-8 font-mono max-w-[280px]">
            {error.message || "An unexpected anomaly was detected in the neural routing layer."}
          </p>

          <button
            onClick={() => reset()}
            className="group flex items-center justify-center gap-3 w-full py-4 px-6 relative overflow-hidden transition-all duration-300 hover:border-white/20"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.8)",
              fontFamily: "var(--font-space-mono, monospace)",
              fontSize: "11px",
              letterSpacing: "0.15em",
            }}
          >
            <RefreshCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            RETRY ACTION
            
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
