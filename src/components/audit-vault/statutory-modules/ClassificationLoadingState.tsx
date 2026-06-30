import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";
import { steps } from "@/hooks/useAuditVault";

interface Props {
  isAuditing: boolean;
  currentStep: number;
}

export function ClassificationLoadingState({ isAuditing, currentStep }: Props) {
  return (
    <AnimatePresence mode="wait">
      {isAuditing && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="w-full max-w-xl bg-zinc-950/40 border border-zinc-900 p-8 text-center space-y-6 mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        >
          <div className="flex justify-center">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <span className="absolute inset-0 border border-t-[#D4CAA3] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></span>
              <Shield className="w-4 h-4 text-[#D4CAA3]/30 animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-sans tracking-[0.3em] text-[#D4CAA3] font-bold uppercase">
              {steps[currentStep]}
            </p>
            <div className="w-full bg-zinc-900 h-[1px] max-w-xs mx-auto overflow-hidden">
              <motion.div
                className="h-full bg-[#D4CAA3]"
                initial={{ width: "0%" }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
