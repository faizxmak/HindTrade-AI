"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Package, X } from "lucide-react";
import { useInventoryIngestion } from "@/hooks/useInventoryIngestion";
import { WizardStepFourHsn, WizardStepOneBasic, WizardStepThreeJourney, WizardStepTwoMaterial } from "./inventory-wizard";

interface ProductIngestionWizardProps {
  isOpen: boolean;
  onClose: () => void;
  firmId: string;
  editingProduct?: any;
  workspaceMode?: "modal" | "page";
}

export function ProductIngestionWizard({ isOpen, onClose, firmId, editingProduct, workspaceMode = "modal" }: ProductIngestionWizardProps) {
  const { currentStep, formData, updateFormData, loadingStates, handlers } = useInventoryIngestion({
    isOpen,
    onClose,
    editingProduct,
    firmId,
  });

  const inputClass = "w-full bg-[#0A0A0A] border border-white/10 text-[#F9F6EE] font-sans text-sm px-4 py-3 outline-none focus:border-[#D4CAA3]/60 transition-colors placeholder:text-zinc-700 rounded-none";
  const labelClass = "text-[10px] font-mono font-bold tracking-[0.2em] text-zinc-500 uppercase mb-2 block";
  const isPage = workspaceMode === "page";

  if (!isOpen) return null;

  const handleClose = () => {
    handlers.reset();
    onClose();
  };

  const updateMaterial = (index: number, field: "name" | "percentage", value: string | number) => {
    const next = [...formData.materials];
    next[index] = { ...next[index], [field]: value } as any;
    updateFormData("materials", next);
  };

  const updateJourney = (index: number, field: "step" | "title" | "location" | "timestamp", value: string | number) => {
    const next = [...formData.journey];
    next[index] = { ...next[index], [field]: value } as any;
    updateFormData("journey", next);
  };

  const renderStep = () => {
    if (currentStep === 1) {
      return <WizardStepOneBasic formData={formData as any} updateFormData={updateFormData as any} inputClass={inputClass} labelClass={labelClass} />;
    }

    if (currentStep === 2) {
      return (
        <WizardStepTwoMaterial
          formData={formData as any}
          updateFormData={updateFormData as any}
          inputClass={inputClass}
          labelClass={labelClass}
          onAddMaterial={() => updateFormData("materials", [...formData.materials, { name: "", percentage: 10 }])}
          onRemoveMaterial={(index) => updateFormData("materials", formData.materials.filter((_, i) => i !== index))}
          onUpdateMaterial={updateMaterial}
        />
      );
    }

    if (currentStep === 3) {
      return (
        <WizardStepThreeJourney
          formData={formData as any}
          inputClass={inputClass}
          labelClass={labelClass}
          onAddJourney={() =>
            updateFormData("journey", [
              ...formData.journey,
              { step: formData.journey.length + 1, title: "", location: "Jalandhar, IN", timestamp: new Date().toISOString() },
            ])
          }
          onRemoveJourney={(index) => updateFormData("journey", formData.journey.filter((_, i) => i !== index))}
          onUpdateJourney={updateJourney}
        />
      );
    }

    return (
      <WizardStepFourHsn
        hsnCode={formData.hsnCode}
        liveEngineData={formData.liveEngineData}
        flagUncertainty={formData.flagUncertainty}
        isAnalyzing={loadingStates.isAnalyzing}
        isSubmitting={loadingStates.isSubmitting}
        isValidatingHsn={loadingStates.isValidatingHsn}
        onFlagUncertaintyChange={(nextValue) => updateFormData("flagUncertainty", nextValue)}
        onManualAudit={handlers.requestManualAudit}
        onFinalize={handlers.submit}
      />
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] w-screen h-screen flex items-center justify-center overflow-hidden">
        {!isPage && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 pointer-events-auto" onClick={handleClose} />}
        <div className={isPage ? "w-full relative bg-transparent text-left" : "relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0A0A0A] border border-white/10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] rounded-none transition-transform duration-300 scale-100 p-8 text-left"}>
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/40 to-transparent" />
          <div className="pb-0 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-[#D4CAA3]" />
              <div>
                <h3 className="text-xl font-serif text-[#F9F6EE] leading-none">Sovereign Asset Ingestion</h3>
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mt-1">
                  Step {currentStep} of 4: {currentStep === 1 ? "Product Identity" : currentStep === 2 ? "Manufacturing Details" : currentStep === 3 ? "Supply Chain Journey" : "Compliance Seal"}
                </span>
              </div>
            </div>
            {!isPage && (
              <button onClick={handleClose} className="text-zinc-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className={isPage ? "mt-8" : "p-8 pb-0 pl-0 pr-0"}>
            {loadingStates.error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono p-4 mb-6 uppercase tracking-widest">{loadingStates.error}</div>}
            {loadingStates.isSuccess ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full border border-[#D4CAA3]/40 flex items-center justify-center mb-4">
                  <span className="text-[#D4CAA3] text-2xl">✓</span>
                </div>
                <h4 className="text-lg font-serif text-white uppercase tracking-wider">{formData.flagUncertainty ? "MANUAL AUDIT TICKET LOGGED" : "ASSET INGESTION RECORD ANCHORED"}</h4>
                <p className="text-[10px] font-mono text-zinc-500 tracking-widest mt-2 uppercase">Logistics Ledger updated successfully</p>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div key={currentStep} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.24 }}>
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            )}

            {currentStep < 4 && !loadingStates.isSuccess && (
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between">
                {currentStep > 1 ? (
                  <button onClick={handlers.prevStep} disabled={loadingStates.isSubmitting || loadingStates.isAnalyzing} className="flex items-center gap-2 border border-white/10 hover:bg-white/5 text-zinc-400 font-mono text-[10px] tracking-widest uppercase px-5 py-3.5 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                ) : <div />}

                <button onClick={handlers.nextStep} disabled={currentStep === 1 && (!formData.productName.trim() || !formData.category.trim())} className="flex items-center gap-2 bg-white text-black hover:bg-[#D4CAA3] disabled:opacity-30 disabled:cursor-not-allowed font-mono text-[10px] tracking-widest uppercase px-6 py-3.5 transition-all">
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
