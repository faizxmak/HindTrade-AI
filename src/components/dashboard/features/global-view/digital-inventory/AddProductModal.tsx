"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useProductIngestion } from "@/hooks/useProductIngestion";
import { useProductStore } from "@/lib/store";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  const { firmDetails } = useProductStore();
  const { ingestProduct, isIngesting, error: ingestError } = useProductIngestion();
  
  const [name, setName] = useState("");
  const [moq, setMoq] = useState("");
  const [materials, setMaterials] = useState([{ name: "", percentage: 100 }]);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [modalDragActive, setModalDragActive] = useState(false);

  const handleAddMaterial = () => {
    setMaterials([...materials, { name: "", percentage: 0 }]);
  };

  const handleRemoveMaterial = (index: number) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const handleMaterialChange = (index: number, field: "name" | "percentage", value: string) => {
    const newMaterials = [...materials];
    if (field === "name") {
      newMaterials[index].name = value;
    } else {
      newMaterials[index].percentage = parseInt(value) || 0;
    }
    setMaterials(newMaterials);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !moq.trim() || !firmDetails?.id || materials.some(m => !m.name.trim())) return;

    // Optional: Validate total percentage adds to 100
    // We'll trust the user for now or they can enter partial data

    const success = await ingestProduct(
      firmDetails.id,
      name.trim(),
      materials,
      moq.trim(),
      attachedFile
    );

    if (success) {
      setName("");
      setMoq("");
      setMaterials([{ name: "", percentage: 100 }]);
      setAttachedFile(null);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-2xl p-4"
          onClick={() => !isIngesting && onClose()}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            className="bg-[#0D0D0D] border border-[#D4CAA3]/20 w-full max-w-md relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.9)] max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/40 to-transparent" />
            
            <div className="flex-none p-10 pb-6">
              <button
                onClick={() => !isIngesting && onClose()}
                className="absolute top-6 right-6 text-zinc-600 hover:text-[#D4CAA3] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-2xl font-serif text-[#F9F6EE] mb-2 tracking-tight">Ingest Asset</h3>
              <p className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
                Add to Digital Inventory Ledger
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-10 pb-10 scrollbar-hide">
              {ingestError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono p-4 mb-6 uppercase tracking-widest">{ingestError}</div>
              )}

              <form id="add-product-form" onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-[9px] font-mono font-bold tracking-[0.3em] text-zinc-500 uppercase mb-3 block">
                    Product Nomenclature
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Premium Leather Briefcase"
                    required
                    className="w-full bg-[#050505] border border-white/5 text-[#F9F6EE] text-sm px-5 py-4 outline-none focus:border-[#D4CAA3]/40 transition-colors placeholder:text-zinc-800 font-mono"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-mono font-bold tracking-[0.3em] text-zinc-500 uppercase mb-3 block">
                    Minimum Order Quantity (MOQ)
                  </label>
                  <input
                    value={moq}
                    onChange={(e) => setMoq(e.target.value)}
                    placeholder="e.g., 500 Units"
                    required
                    className="w-full bg-[#050505] border border-white/5 text-[#F9F6EE] text-sm px-5 py-4 outline-none focus:border-[#D4CAA3]/40 transition-colors placeholder:text-zinc-800 font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-[9px] font-mono font-bold tracking-[0.3em] text-zinc-500 uppercase block">
                      Material Specifications
                    </label>
                    <button type="button" onClick={handleAddMaterial} className="text-[#D4CAA3] text-[9px] font-mono uppercase tracking-widest flex items-center gap-1 hover:text-white transition-colors">
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {materials.map((mat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          value={mat.name}
                          onChange={(e) => handleMaterialChange(idx, "name", e.target.value)}
                          placeholder="Material Name"
                          required
                          className="flex-1 bg-[#050505] border border-white/5 text-[#F9F6EE] text-sm px-4 py-3 outline-none focus:border-[#D4CAA3]/40 transition-colors placeholder:text-zinc-800 font-mono"
                        />
                        <div className="relative w-24">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={mat.percentage}
                            onChange={(e) => handleMaterialChange(idx, "percentage", e.target.value)}
                            required
                            className="w-full bg-[#050505] border border-white/5 text-[#F9F6EE] text-sm px-4 py-3 outline-none focus:border-[#D4CAA3]/40 transition-colors font-mono"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 text-xs font-mono">%</span>
                        </div>
                        {materials.length > 1 && (
                          <button type="button" onClick={() => handleRemoveMaterial(idx)} className="p-3 text-zinc-600 hover:text-red-400 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Drag-and-Drop Image Slot */}
                <div className="flex flex-col gap-y-2 mt-5">
                  <span className="font-sans text-[9px] tracking-[0.2em] text-zinc-500 uppercase font-semibold">
                    PRODUCT IMAGE ASSET (.PNG / .JPG / .WEBP)
                  </span>
                  
                  <div
                    onDragOver={(e) => { e.preventDefault(); setModalDragActive(true); }}
                    onDragLeave={() => setModalDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setModalDragActive(false);
                      const file = e.dataTransfer.files?.[0];
                      // Client side validation
                      if (file && file.size <= 5 * 1024 * 1024 && file.type.startsWith('image/')) {
                        setAttachedFile(file);
                      } else if (file) {
                        alert("Please upload a valid image under 5MB.");
                      }
                    }}
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/png,image/jpeg,image/webp';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file && file.size <= 5 * 1024 * 1024) {
                          setAttachedFile(file);
                        } else if (file) {
                          alert("Please upload a valid image under 5MB.");
                        }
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
                          Ready for ingestion ({Math.round(attachedFile.size / 1024)} KB)
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-sans text-[10px] tracking-widest text-zinc-400 uppercase font-medium">
                          Drop Product Image Here
                        </span>
                        <span className="font-sans text-[9px] text-zinc-600 tracking-wider uppercase mt-1">
                          or click to navigate file system
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
            
            <div className="flex-none p-10 pt-6 border-t border-white/5">
              <button
                type="submit"
                form="add-product-form"
                disabled={isIngesting || !name.trim() || !moq.trim() || materials.some(m => !m.name.trim())}
                className="w-full bg-[#D4CAA3] text-black font-bold text-[10px] tracking-[0.3em] uppercase py-5 flex items-center justify-center gap-3 hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                {isIngesting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Ingesting Asset...</>
                ) : (
                  <><CheckCircle2 className="w-4 h-4" /> FINALIZE INGESTION</>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
