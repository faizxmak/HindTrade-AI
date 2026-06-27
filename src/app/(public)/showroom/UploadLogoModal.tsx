"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, UploadCloud, CheckCircle2, Loader2, Mail, Sparkles } from "lucide-react";

type UploadState = "idle" | "uploaded" | "analyzing" | "success";

interface UploadLogoModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export function UploadLogoModal({ isOpen, onClose, productName }: UploadLogoModalProps) {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const resetAndClose = () => {
    setUploadState("idle");
    setFileName(null);
    setEmail("");
    onClose();
  };

  const handleFile = useCallback((file: File) => {
    setFileName(file.name);
    setUploadState("uploaded");
  }, []);

  const handleSubmit = async () => {
    if (!email || !fileName) return;
    setUploadState("analyzing");

    // Simulate Agent Ekayan analysis (UI-only for now)
    await new Promise((resolve) => setTimeout(resolve, 3200));
    setUploadState("success");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
        onClick={resetAndClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-[#0A0A0A] border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <div className="space-y-0.5">
              <h2 className="font-serif text-base text-[#F9F6EE] tracking-wide">
                Custom Branding Studio
              </h2>
              <p className="text-[9px] tracking-[0.2em] text-zinc-500 uppercase font-light">
                {productName}
              </p>
            </div>
            <button
              onClick={resetAndClose}
              className="text-zinc-500 hover:text-white transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-6 space-y-5">

            {/* STATE: IDLE — Drop Zone */}
            {uploadState === "idle" && (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFile(file);
                }}
                className={`relative w-full min-h-[220px] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 cursor-pointer ${
                  dragActive
                    ? "border-[#D4CAA3] bg-[#D4CAA3]/[0.04] shadow-[0_0_30px_rgba(212,202,163,0.15)]"
                    : "border-white/10 bg-zinc-950/30 hover:border-white/20 hover:bg-zinc-950/50"
                }`}
              >
                <UploadCloud className={`w-8 h-8 mb-3 transition-colors ${dragActive ? "text-[#D4CAA3]" : "text-zinc-600"}`} />
                <span className="font-sans text-[11px] tracking-[0.15em] text-zinc-300 uppercase font-medium text-center leading-relaxed">
                  Drop your Brand Logo (PNG/SVG) here
                </span>
                <span className="font-sans text-[10px] tracking-[0.12em] text-zinc-500 mt-1.5 text-center">
                  for a custom 8K Render & Escrow Quote
                </span>
                <span className="font-sans text-[8px] text-zinc-600 uppercase tracking-widest mt-3">
                  or click to browse
                </span>
                <input
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept=".png,.svg,.jpg,.jpeg,.webp"
                />
              </div>
            )}

            {/* STATE: UPLOADED — Show file + email input */}
            {uploadState === "uploaded" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {/* File confirmation */}
                <div className="flex items-center gap-3 bg-[#D4CAA3]/[0.06] border border-[#D4CAA3]/20 px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4CAA3] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] tracking-[0.15em] text-[#D4CAA3] uppercase font-medium block truncate">
                      {fileName}
                    </span>
                    <span className="text-[8px] tracking-[0.2em] text-zinc-500 uppercase">
                      Ready for AI render
                    </span>
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-[9px] tracking-[0.2em] text-zinc-500 uppercase font-medium flex items-center gap-1.5">
                    <Mail className="w-3 h-3" /> Delivery Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full bg-zinc-950 border border-white/10 text-[#F9F6EE] text-sm px-4 py-3 font-sans tracking-wider outline-none focus:border-[#D4CAA3]/50 transition-colors placeholder:text-zinc-600"
                  />
                </div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  disabled={!email}
                  className="w-full bg-[#D4CAA3] text-[#0A0A0A] font-bold tracking-[0.2em] font-sans text-[11px] uppercase py-3.5 hover:bg-[#c5b992] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Generate 8K Render & Quote
                </button>
              </motion.div>
            )}

            {/* STATE: ANALYZING — Agent Ekayan Loading */}
            {uploadState === "analyzing" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 space-y-5"
              >
                <div className="relative">
                  <Loader2 className="w-10 h-10 text-[#D4CAA3] animate-spin" />
                  <Sparkles className="w-4 h-4 text-[#D4CAA3] absolute -top-1 -right-1 animate-pulse" />
                </div>
                <div className="text-center space-y-1.5">
                  <p className="text-[11px] tracking-[0.2em] text-[#D4CAA3] uppercase font-semibold">
                    Agent Ekayan is analyzing design...
                  </p>
                  <p className="text-[9px] tracking-[0.15em] text-zinc-500 uppercase font-light">
                    Generating custom render for {productName}
                  </p>
                </div>

                {/* Animated progress bar */}
                <div className="w-48 h-[2px] bg-zinc-800 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, ease: "linear" }}
                    className="h-full bg-gradient-to-r from-[#D4CAA3]/50 to-[#D4CAA3]"
                  />
                </div>
              </motion.div>
            )}

            {/* STATE: SUCCESS */}
            {uploadState === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 space-y-5"
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#DEFF9A]/30 bg-[#DEFF9A]/[0.06] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#DEFF9A]" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm tracking-[0.15em] text-[#F9F6EE] uppercase font-semibold">
                    Design Received
                  </p>
                  <p className="text-[10px] tracking-[0.12em] text-zinc-400 leading-relaxed max-w-xs">
                    Your 8K branded render and escrow-backed quote will be delivered to{" "}
                    <span className="text-[#D4CAA3] font-medium">{email}</span> within 2 hours.
                  </p>
                </div>
                <button
                  onClick={resetAndClose}
                  className="text-[10px] tracking-[0.2em] text-zinc-500 hover:text-[#D4CAA3] uppercase transition-colors mt-2"
                >
                  Close & Browse More
                </button>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-white/[0.04] flex items-center justify-between">
            <span className="text-[8px] tracking-[0.2em] text-zinc-600 uppercase">
              Powered by Agent Ekayan
            </span>
            <span className="text-[8px] tracking-[0.2em] text-zinc-600 uppercase">
              Escrow Protected
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
