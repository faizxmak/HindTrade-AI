"use client";

import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import type { InventoryMaterialInput, InventoryJourneyInput } from "@/lib/services/inventory.service";

type FormDataState = {
  productName: string;
  category: string;
  productImageUrl: string;
  materials: InventoryMaterialInput[];
  journey: InventoryJourneyInput[];
  tradeTerms: {
    incoterms: string;
    moq: string;
    payment_terms: string;
    logistics_partner: string;
    port_of_loading: string;
    lead_time_days: number;
  };
  flagUncertainty: boolean;
  liveEngineData: any;
  hsnCode: string;
};

type Props = {
  formData: FormDataState;
  updateFormData: <K extends keyof FormDataState>(field: K, value: FormDataState[K]) => void;
  inputClass: string;
  labelClass: string;
  onAddMaterial: () => void;
  onRemoveMaterial: (index: number) => void;
  onUpdateMaterial: (index: number, field: keyof InventoryMaterialInput, value: string | number) => void;
};

export function WizardStepTwoMaterial({
  formData,
  updateFormData,
  inputClass,
  labelClass,
  onAddMaterial,
  onRemoveMaterial,
  onUpdateMaterial,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className={labelClass}>Raw Materials Composition (%)</label>
          <button
            onClick={onAddMaterial}
            className="text-[9px] font-mono text-[#D4CAA3] hover:underline uppercase"
          >
            + Add Component
          </button>
        </div>
        <div className="space-y-3">
          {formData.materials.map((material, index) => (
            <div key={index} className="flex gap-3 items-center">
              <input
                value={material.name}
                onChange={(e) => onUpdateMaterial(index, "name", e.target.value)}
                placeholder="Material name"
                className={`${inputClass} !py-2`}
              />
              <div className="flex items-center gap-2 w-32 shrink-0">
                <input
                  type="number"
                  value={material.percentage}
                  onChange={(e) => onUpdateMaterial(index, "percentage", Number(e.target.value))}
                  className={`${inputClass} !py-2 text-center w-16`}
                />
                <span className="font-mono text-zinc-500 text-xs">%</span>
              </div>
              <button onClick={() => onRemoveMaterial(index)} className="text-red-500/60 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5 pt-6 mt-6">
        <h4 className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#D4CAA3] uppercase mb-4">
          Logistics & B2B Commercial Parameters
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Incoterms Rule</label>
            <input
              value={formData.tradeTerms.incoterms}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, incoterms: e.target.value })}
              placeholder="e.g., FOB Mundra"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Minimum Order Quantity (MOQ)</label>
            <input
              value={formData.tradeTerms.moq}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, moq: e.target.value })}
              placeholder="e.g., 500 units"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Payment Security / Terms</label>
            <input
              value={formData.tradeTerms.payment_terms}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, payment_terms: e.target.value })}
              placeholder="e.g., L/C at sight"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Port of Loading (Origin)</label>
            <input
              value={formData.tradeTerms.port_of_loading}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, port_of_loading: e.target.value })}
              placeholder="e.g., Mundra Port"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Logistics handling Partner</label>
            <input
              value={formData.tradeTerms.logistics_partner}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, logistics_partner: e.target.value })}
              placeholder="e.g., DHL / Maersk"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Manufacturing Lead Time (Days)</label>
            <input
              type="number"
              value={formData.tradeTerms.lead_time_days}
              onChange={(e) => updateFormData("tradeTerms", { ...formData.tradeTerms, lead_time_days: Number(e.target.value) })}
              placeholder="e.g., 45"
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
