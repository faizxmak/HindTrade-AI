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
  inputClass: string;
  labelClass: string;
  onAddJourney: () => void;
  onRemoveJourney: (index: number) => void;
  onUpdateJourney: (index: number, field: keyof InventoryJourneyInput, value: string | number) => void;
};

export function WizardStepThreeJourney({ formData, inputClass, labelClass, onAddJourney, onRemoveJourney, onUpdateJourney }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className={labelClass}>Supply Chain Timeline Milestones</label>
          <button
            onClick={onAddJourney}
            className="text-[9px] font-mono text-[#D4CAA3] hover:underline uppercase"
          >
            + Add Milestone
          </button>
        </div>
        <div className="space-y-3">
          {formData.journey.map((journey, index) => (
            <div key={index} className="flex gap-3 items-center">
              <span className="text-[10px] font-mono text-zinc-600 w-8">0{index + 1}</span>
              <input
                value={journey.title}
                onChange={(e) => onUpdateJourney(index, "title", e.target.value)}
                placeholder="Milestone description"
                className={`${inputClass} !py-2`}
              />
              <input
                value={journey.location}
                onChange={(e) => onUpdateJourney(index, "location", e.target.value)}
                placeholder="Location"
                className={`${inputClass} !py-2 w-36 shrink-0`}
              />
              <button onClick={() => onRemoveJourney(index)} className="text-red-500/60 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
