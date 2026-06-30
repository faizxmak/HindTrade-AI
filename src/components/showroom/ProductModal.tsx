"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ShowroomProduct } from "@/types/trade-asset";
import { useTradeDossier } from "@/hooks/useTradeDossier";

import AgentEkayanChat from "./dossier/AgentEkayanChat";
import { VisualAnchor } from "./dossier-modules/VisualAnchor";
import { ComplianceMatrix } from "./dossier-modules/ComplianceMatrix";
import { TechSpecsModule } from "./dossier-modules/TechSpecsModule";
import { LogisticsTerminal } from "./dossier-modules/LogisticsTerminal";
import { BrandSubmission } from "./dossier-modules/BrandSubmission";

interface ProductModalProps {
  product: ShowroomProduct | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    moqValue,
    setMoqValue,
    dragOver,
    setDragOver,
    uploadedFile,
    setUploadedFile,
    handleEscrowRequest,
  } = useTradeDossier(product, onClose);

  return (
    <AnimatePresence>
      {product && (
        <>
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
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 48px 96px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              {/* TOP BAR */}
              <div
                className="flex items-center justify-between px-6 shrink-0"
                style={{ height: "56px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-4">
                  <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "9px", letterSpacing: "0.25em", color: "rgba(255,255,255,0.35)" }}>
                    HINDTRADE AI // PRODUCTION TERMINAL
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400/60 animate-pulse" />
                    <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "9px", color: "rgba(255,255,255,0.25)" }}>VERIFIED</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="transition-colors duration-150 hover:text-white/70"
                  style={{ fontFamily: "var(--font-space-mono)", fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.30)" }}
                  aria-label="Close modal"
                >
                  ESC ×
                </button>
              </div>

              {/* SPLIT BODY */}
              <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
                <VisualAnchor product={product} />
                
                <div
                  className="flex-1 overflow-y-auto p-8 space-y-6"
                  style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.1) transparent" }}
                >
                  <ComplianceMatrix product={product} />
                  <TechSpecsModule product={product} />
                  <LogisticsTerminal product={product} moqValue={moqValue} setMoqValue={setMoqValue} />
                  <BrandSubmission 
                    dragOver={dragOver} 
                    setDragOver={setDragOver} 
                    uploadedFile={uploadedFile} 
                    setUploadedFile={setUploadedFile} 
                    onRequestEscrow={handleEscrowRequest} 
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <AgentEkayanChat dossierData={product} />
        </>
      )}
    </AnimatePresence>
  );
}
