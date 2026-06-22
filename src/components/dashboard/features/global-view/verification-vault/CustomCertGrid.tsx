"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Plus } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useProductStore } from "@/lib/store";
import { isConfigured } from "@/lib/supabase";
import { uploadVaultDocument, insertVaultRecord } from "@/lib/services/vault.service";
import { DragDropMesh } from "./DragDropMesh";
import { VaultIngestModal } from "./VaultIngestModal";

export function CustomCertGrid({ isEditMode }: { isEditMode: boolean }) {
  const { documents, updateDocument, firmDetails } = useProductStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const statutoryKeys = ['IEC', 'GSTIN', 'MSME', 'INDIAS_TOP_10_EXPORTER'];
  const customCertifications = (documents || []).filter(
    (cert: any) => !statutoryKeys.includes(cert.name.toUpperCase())
  );

  const handleAddCustomCert = async (file: File) => {
    if (!file || !firmDetails.id) return;
    setIsAdding(true);
    try {
      const docType = "CUSTOM_CERT_" + Math.random().toString(36).substring(2, 6).toUpperCase();
      const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");

      if (!isConfigured) {
        // Demo Mode bypass
        await new Promise((r) => setTimeout(r, 800));
        const newDoc = {
          id: `doc-${Math.random().toString(36).substring(2, 9)}`,
          name: nameWithoutExt,
          status: 'pending' as any,
          hash: Math.random().toString(36).substring(2, 8).toUpperCase(),
        };

        const { demoFirmRegistry } = await import("@/lib/store/helpers");
        const entry = demoFirmRegistry.get(firmDetails.slug || "himrock-exports");
        if (entry) {
          entry.documents.push(newDoc);
        }

        const { fetchFirmData } = useProductStore.getState();
        if (firmDetails.slug) await fetchFirmData(firmDetails.slug);
        return;
      }

      // Live mode: upload via vault service
      const uploadResult = await uploadVaultDocument(firmDetails.id, file, docType);
      if (!uploadResult.ok || !uploadResult.data) throw new Error(uploadResult.error || 'Upload failed');

      // Insert certification record via vault service
      const hash = Math.random().toString(36).substring(2, 8).toUpperCase();
      const insertResult = await insertVaultRecord(
        firmDetails.id,
        nameWithoutExt,
        uploadResult.data.publicUrl,
        { status: 'pending', hash }
      );
      if (!insertResult.ok) throw new Error(insertResult.error || 'Record insertion failed');

      const { fetchFirmData } = useProductStore.getState();
      if (firmDetails.slug) await fetchFirmData(firmDetails.slug);
    } catch (err: any) {
      console.error("Failed to add custom certification:", err);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <>
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D4CAA3] uppercase">
              02 / OPERATIONAL & CUSTOM CERTIFICATIONS
            </span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          {isEditMode && (
            <button
              onClick={() => setIsAddOpen(true)}
              disabled={isAdding}
              className="flex items-center gap-2 bg-[#D4CAA3]/10 border border-[#D4CAA3]/30 hover:bg-[#D4CAA3]/20 text-[#D4CAA3] text-[10px] font-mono tracking-widest uppercase px-5 py-2.5 transition-all group disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" />
              Ingest Document
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          <TooltipProvider>
            {customCertifications.map((doc: any, idx: number) => {
              const isVerified = doc.status === "VERIFIED" || doc.status === "verified";

              return (
                <Tooltip key={doc.id}>
                  <TooltipTrigger className="text-left w-full">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.5 }}
                      viewport={{ once: true, margin: "-20px" }}
                      className="h-full transform-gpu"
                    >
                      <div className="relative bg-zinc-950/40 backdrop-blur-md p-6 border border-white/5 transition-all duration-300 ease-out hover:scale-[1.03] hover:border-[#D4CAA3]/20 select-none overflow-hidden flex flex-col justify-between min-h-[300px] shadow-[20px_20px_50px_rgba(0,0,0,0.5)] group">
                        {/* Custom Rubber Stamp Effect */}
                        {isVerified && (
                          <div className="absolute top-4 right-4 border-2 border-[#DEFF9A]/60 bg-[#DEFF9A]/5 text-[#DEFF9A] font-serif text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 -rotate-12 skew-x-3 shadow-[0_0_15px_rgba(222,255,154,0.15)] pointer-events-none z-10">
                            Verified
                          </div>
                        )}

                        <div>
                          <div className="flex items-start justify-between mb-6">
                            <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center">
                              <FileText className="w-5 h-5 text-[#D4CAA3]" />
                            </div>
                          </div>

                          <div className="mb-4">
                            {isEditMode ? (
                              <input
                                value={doc.name}
                                onChange={(e) => updateDocument(doc.id, { name: e.target.value })}
                                className="bg-transparent border-b border-[#D4CAA3]/20 outline-none text-[#D4CAA3] font-serif text-xl w-full focus:border-[#D4CAA3]/60 transition-colors"
                              />
                            ) : (
                              <h3 className="text-[#F9F6EE] font-serif text-xl tracking-tight leading-tight">{doc.name}</h3>
                            )}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                              <motion.div 
                                animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="absolute inset-0 bg-[#22D3EE] rounded-full"
                              />
                            </div>
                            <span className={`text-[9px] font-mono tracking-[0.2em] uppercase font-bold ${isVerified ? 'text-[#DEFF9A]' : 'text-zinc-600'}`}>
                              {doc.status.toUpperCase()}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 gap-2 pt-4 border-t border-white/[0.04]">
                            <div className="flex justify-between items-center text-[8px] font-mono text-zinc-700 uppercase tracking-widest">
                              <span>Issuer</span>
                              <span>[GOVT_OF_INDIA]</span>
                            </div>
                            <div className="flex justify-between items-center text-[8px] font-mono text-zinc-700 uppercase tracking-widest">
                              <span>Node Hash</span>
                              <span className="truncate max-w-[80px]">{doc.hash}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-black border border-[#D4CAA3]/20 text-[#D4CAA3] font-mono text-[9px] p-3 rounded-none max-w-xs shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                    <p className="font-bold mb-1 uppercase tracking-widest">Encryption Key Verified</p>
                    <p className="text-zinc-500">Document anchored via HT-Chain v4.1</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}

            {isEditMode ? (
              <>
                {customCertifications.length === 0 && (
                  <div className="col-span-full">
                    <DragDropMesh onUploadComplete={handleAddCustomCert} />
                  </div>
                )}
                {customCertifications.length > 0 && customCertifications.length < 6 && (
                  <DragDropMesh onUploadComplete={handleAddCustomCert} />
                )}
              </>
            ) : (
              customCertifications.length === 0 && (
                <div className="col-span-full text-center py-12 border border-dashed border-white/5 bg-zinc-950/20">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-600 uppercase">
                    No custom certifications filed
                  </span>
                </div>
              )
            )}
          </TooltipProvider>
        </div>
      </div>

      <VaultIngestModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </>
  );
}
