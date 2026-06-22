"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, ShieldCheck } from "lucide-react";
import { useProductStore } from "@/lib/store";
import { isConfigured } from "@/lib/supabase";
import { uploadVaultDocument, insertVaultRecord } from "@/lib/services/vault.service";

interface VaultIngestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VaultIngestModal({ isOpen, onClose }: VaultIngestModalProps) {
  const { firmDetails } = useProductStore();
  const [assetNomenclature, setAssetNomenclature] = useState("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [modalDragActive, setModalDragActive] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  const handleUnifiedIngestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetNomenclature.trim() || !attachedFile || !firmDetails.id) return;
    setIsAdding(true);
    setAddError(null);

    try {
      if (!isConfigured) {
        // DEMO MODE BYPASS: Add custom certification in-memory
        await new Promise((r) => setTimeout(r, 800));
        const newDoc = {
          id: `doc-${Math.random().toString(36).substring(2, 9)}`,
          name: assetNomenclature.trim(),
          status: 'pending' as any,
          hash: Math.random().toString(36).substring(2, 8).toUpperCase(),
        };
        
        const { demoFirmRegistry } = await import("@/lib/store/helpers");
        const entry = demoFirmRegistry.get(firmDetails.slug || "himrock-exports");
        if (entry) {
          entry.documents.push(newDoc);
        }
        
        // Refresh local store details
        const { fetchFirmData } = useProductStore.getState();
        if (firmDetails.slug) await fetchFirmData(firmDetails.slug);
        
        setAssetNomenclature("");
        setAttachedFile(null);
        onClose();
        return;
      }

      // 1. Upload file via vault service
      const uploadResult = await uploadVaultDocument(firmDetails.id, attachedFile, 'custom');
      if (!uploadResult.ok || !uploadResult.data) throw new Error(uploadResult.error || 'Upload failed');

      // 2. Insert certification record via vault service
      const insertResult = await insertVaultRecord(
        firmDetails.id,
        assetNomenclature.trim(),
        uploadResult.data.publicUrl,
        { status: 'pending' }
      );
      if (!insertResult.ok) throw new Error(insertResult.error || 'Record insertion failed');

      // 3. Success cleanup loops: Reset local UI state inputs and dismiss modal viewport view
      setAssetNomenclature("");
      setAttachedFile(null);
      onClose();
      
      const { fetchFirmData } = useProductStore.getState();
      if (firmDetails.slug) await fetchFirmData(firmDetails.slug);

    } catch (err: any) {
      console.error("Critical: Unified compliance ingestion chain broke down:", err);
      setAddError(err.message || "Failed to finalize asset ingestion.");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-2xl p-4"
          onClick={() => !isAdding && onClose()}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            className="bg-[#0D0D0D] border border-[#D4CAA3]/20 w-full max-w-md relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/40 to-transparent" />
            <button
              onClick={() => !isAdding && onClose()}
              className="absolute top-6 right-6 text-zinc-600 hover:text-[#D4CAA3] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-10">
              <h3 className="text-2xl font-serif text-[#F9F6EE] mb-2 tracking-tight">Ingest Trust Asset</h3>
              <p className="text-[10px] font-mono tracking-widest text-zinc-600 mb-8 uppercase">
                Anchoring new document to Sovereign Ledger
              </p>

              {addError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono p-4 mb-6 uppercase tracking-widest">{addError}</div>
              )}

              <form onSubmit={handleUnifiedIngestionSubmit} className="space-y-6">
                <div>
                  <label className="text-[9px] font-mono font-bold tracking-[0.3em] text-zinc-500 uppercase mb-3 block">
                    Asset Nomenclature
                  </label>
                  <input
                    value={assetNomenclature}
                    onChange={(e) => setAssetNomenclature(e.target.value)}
                    placeholder="e.g., ISO-9001 AUDIT"
                    required
                    className="w-full bg-[#050505] border border-white/5 text-[#F9F6EE] text-sm px-5 py-4 outline-none focus:border-[#D4CAA3]/40 transition-colors placeholder:text-zinc-800 font-mono"
                  />
                </div>

                {/* Dynamic Drag-and-Drop Attachment Slot inside the Ingestion Modal */}
                <div className="flex flex-col gap-y-2 mt-5">
                  <span className="font-sans text-[9px] tracking-[0.2em] text-zinc-500 uppercase font-semibold">
                    SUPPORTING CERTIFICATE ASSET (.PDF / .PNG / .JPG)
                  </span>
                  
                  <div
                    onDragOver={(e) => { e.preventDefault(); setModalDragActive(true); }}
                    onDragLeave={() => setModalDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setModalDragActive(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) setAttachedFile(file);
                    }}
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.pdf,.png,.jpg,.jpeg';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) setAttachedFile(file);
                      };
                      input.click();
                    }}
                    className={`w-full h-32 border border-dashed transition-all duration-300 flex flex-col items-center justify-center p-4 cursor-pointer select-none ${
                      modalDragActive
                        ? 'border-[#D4CAA3] bg-zinc-900/50 shadow-[0_0_15px_rgba(212,202,163,0.15)]'
                        : attachedFile 
                          ? 'border-emerald-500/40 bg-emerald-950/5' 
                          : 'border-white/10 bg-zinc-900/20 hover:border-white/20'
                    }`}
                  >
                    {attachedFile ? (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-sans text-xs text-emerald-400 font-semibold tracking-wide">
                          ✓ {attachedFile.name.length > 24 ? attachedFile.name.slice(0, 22) + '...' : attachedFile.name}
                        </span>
                        <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-widest mt-1">
                          Ready for transmission ({Math.round(attachedFile.size / 1024)} KB)
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-sans text-[10px] tracking-widest text-zinc-400 uppercase font-medium">
                          Drop Certificate File Here
                        </span>
                        <span className="font-sans text-[9px] text-zinc-600 tracking-wider uppercase mt-1">
                          or click to navigate file system
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAdding || !assetNomenclature.trim() || !attachedFile}
                  className="w-full bg-[#D4CAA3] text-black font-bold text-[10px] tracking-[0.3em] uppercase py-5 flex items-center justify-center gap-3 hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
                >
                  {isAdding ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Anchoring...</>
                  ) : (
                    <><ShieldCheck className="w-4 h-4" /> FINALIZE INGESTION FOR REVIEW</>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
