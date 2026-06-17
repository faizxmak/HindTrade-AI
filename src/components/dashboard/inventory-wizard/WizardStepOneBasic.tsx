"use client";

import { motion } from "framer-motion";
import { type Dispatch, type SetStateAction } from "react";
import type { InventoryMaterialInput, InventoryJourneyInput } from "@/lib/services/inventory.service";
import { Package } from "lucide-react";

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
};

export function WizardStepOneBasic({ formData, updateFormData, inputClass, labelClass }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 text-[#D4CAA3] mb-2">
        <Package className="w-4 h-4" />
        <span className="text-[9px] font-mono tracking-[0.2em] uppercase">Product Identity</span>
      </div>
      <div>
        <label className={labelClass}>Product Nomenclature</label>
        <input
          value={formData.productName}
          onChange={(e) => updateFormData("productName", e.target.value)}
          placeholder="e.g., Inflatable Match Soccer Ball"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Classification Category</label>
        <input
          value={formData.category}
          onChange={(e) => updateFormData("category", e.target.value)}
          placeholder="e.g., Inflatable Sports Ball"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Sovereign Showcase Image URL</label>
        <input
          value={formData.productImageUrl}
          onChange={(e) => updateFormData("productImageUrl", e.target.value)}
          placeholder="https://images.unsplash.com/..."
          className={inputClass}
        />
      </div>
    </motion.div>
  );
}
