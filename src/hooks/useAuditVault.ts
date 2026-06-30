import { useState } from "react";

export interface GRIResponse {
  hsn_code: string;
  statutory_notes: string;
  gri_rules: {
    [key: string]: string;
  };
  missing_attributes?: string[];
  reasoning?: string;
  competing_headings?: Array<{ code: string; description: string }>;
}

export const steps = [
  "Polling GRI Ruleset...",
  "Consulting Trade Matrix...",
  "Executing Noun Extraction...",
  "Auditing Legal Exclusions...",
  "Finalizing Rule Map..."
];

export function useAuditVault() {
  const [description, setDescription] = useState("");
  const [isAuditing, setIsAuditing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [auditResult, setAuditResult] = useState<GRIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reviewRequested, setReviewRequested] = useState(false);

  const handleExecute = async () => {
    if (!description.trim()) return;

    setIsAuditing(true);
    setError(null);
    setAuditResult(null);
    setCurrentStep(0);
    setReviewRequested(false);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 1000);

    try {
      const response = await fetch("https://hindtrade-ai-gri-engine.vercel.app/api/hsn-audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({ product_description: description })
      });

      if (!response.ok) {
        throw new Error("Operational error returned from engine.");
      }

      const data: GRIResponse = await response.json();
      
      setTimeout(() => {
        clearInterval(stepInterval);
        setAuditResult(data);
        setIsAuditing(false);
      }, 3000);

    } catch (err: any) {
      clearInterval(stepInterval);
      setError(err.message || "An unknown error occurred.");
      setIsAuditing(false);
    }
  };

  const getBaseNoun = (text: string) => {
    const cleaned = text.trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
    const words = cleaned.split(/\s+/);
    return words[words.length - 1] || "Commodity";
  };

  const isAmbiguous = auditResult && (
    auditResult.hsn_code === "Unknown" || 
    auditResult.hsn_code === "Ambiguous" || 
    auditResult.statutory_notes.toLowerCase().includes("no legally defensible path")
  );

  return {
    description,
    setDescription,
    isAuditing,
    currentStep,
    auditResult,
    error,
    reviewRequested,
    setReviewRequested,
    handleExecute,
    getBaseNoun,
    isAmbiguous
  };
}
