"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useProductStore } from "@/lib/store";
import {
  classifyInventoryProduct,
  getComputedAuditTraceFallback,
  getDetectedHsnFallback,
  insertProductRecord,
  requestHsnAudit,
  updateProductRecord,
  uploadVerificationAsset,
  type InventoryClassificationResult,
  type InventoryJourneyInput,
  type InventoryMaterialInput,
  type InventoryTradeTermsInput,
} from "@/lib/services/inventory.service";

type WizardStep = 1 | 2 | 3 | 4;

type FormDataState = {
  productName: string;
  category: string;
  productImageUrl: string;
  materials: InventoryMaterialInput[];
  journey: InventoryJourneyInput[];
  tradeTerms: InventoryTradeTermsInput;
  flagUncertainty: boolean;
  liveEngineData: InventoryClassificationResult | null;
  hsnCode: string;
};

type LoadingStates = {
  isAnalyzing: boolean;
  isSubmitting: boolean;
  isUploading: boolean;
  isValidatingHsn: boolean;
  error: string | null;
  isSuccess: boolean;
};

type InventoryIngestionArgs = {
  isOpen: boolean;
  onClose: () => void;
  editingProduct?: any;
  firmId?: string;
};

const defaultMaterials: InventoryMaterialInput[] = [
  { name: "Leather", percentage: 70 },
  { name: "Synthetic Polyurethane", percentage: 30 },
];

const defaultJourney = (): InventoryJourneyInput[] => [
  { step: 1, title: "Sourcing & Raw Tanning", location: "Jalandhar, IN", timestamp: new Date().toISOString() },
  { step: 2, title: "Stitching & Bladder Assembly", location: "Jalandhar, IN", timestamp: new Date().toISOString() },
];

const defaultTradeTerms: InventoryTradeTermsInput = {
  incoterms: "FOB",
  moq: "500 units",
  payment_terms: "L/C at sight",
  logistics_partner: "Maersk",
  port_of_loading: "Mundra Port",
  lead_time_days: 45,
};

const defaultFormData: FormDataState = {
  productName: "",
  category: "",
  productImageUrl: "",
  materials: defaultMaterials,
  journey: defaultJourney(),
  tradeTerms: defaultTradeTerms,
  flagUncertainty: false,
  liveEngineData: null,
  hsnCode: "9506.99.20",
};

const cloneJourney = () => defaultJourney().map((item) => ({ ...item }));
const cloneMaterials = () => defaultMaterials.map((item) => ({ ...item }));

export function useInventoryIngestion({ isOpen, onClose, editingProduct, firmId }: InventoryIngestionArgs) {
  const { addProductToInventory, updateProduct, firmDetails, fetchDashboardData } = useProductStore();
  const [currentStep, setCurrentStep] = useState<WizardStep>(1);
  const [formData, setFormData] = useState<FormDataState>(defaultFormData);
  const [loadingStates, setLoadingStates] = useState<LoadingStates>({
    isAnalyzing: false,
    isSubmitting: false,
    isUploading: false,
    isValidatingHsn: false,
    error: null,
    isSuccess: false,
  });
  const [debouncedProductName, setDebouncedProductName] = useState("");
  const validationRequestId = useRef(0);

  const activeFirmId = firmId || firmDetails.id || "";
  const activeFirmSlug = firmDetails.slug || "";

  const resetState = () => {
    setCurrentStep(1);
    setFormData(defaultFormData);
    setLoadingStates({
      isAnalyzing: false,
      isSubmitting: false,
      isUploading: false,
      isValidatingHsn: false,
      error: null,
      isSuccess: false,
    });
    setDebouncedProductName("");
  };

  useEffect(() => {
    if (!isOpen) return;

    if (editingProduct) {
      const mappedMaterials = Array.isArray(editingProduct.materials || editingProduct.material)
        ? (editingProduct.materials || editingProduct.material).map((material: any) => {
            if (typeof material === "string") return { name: material, percentage: 100 };
            return { name: material.name || "", percentage: material.percentage || 100 };
          })
        : cloneMaterials();

      const mappedJourney = Array.isArray(editingProduct.journey)
        ? editingProduct.journey.map((journey: any, index: number) => ({
            step: journey.step || index + 1,
            title: journey.title || "",
            location: journey.location || "Jalandhar, IN",
            timestamp: journey.timestamp || new Date().toISOString(),
          }))
        : cloneJourney();

      setFormData({
        productName: editingProduct.name || "",
        category: editingProduct.category || "",
        productImageUrl: editingProduct.image || editingProduct.image_url || "",
        materials: mappedMaterials,
        journey: mappedJourney,
        tradeTerms: {
          incoterms: editingProduct.trade_terms?.incoterms || defaultTradeTerms.incoterms,
          moq: editingProduct.trade_terms?.moq || defaultTradeTerms.moq,
          payment_terms: editingProduct.trade_terms?.payment_terms || defaultTradeTerms.payment_terms,
          logistics_partner: editingProduct.trade_terms?.logistics_partner || defaultTradeTerms.logistics_partner,
          port_of_loading: editingProduct.trade_terms?.port_of_loading || defaultTradeTerms.port_of_loading,
          lead_time_days: Number(editingProduct.trade_terms?.lead_time_days || defaultTradeTerms.lead_time_days),
        },
        flagUncertainty: false,
        liveEngineData: null,
        hsnCode: editingProduct.hsn_code || editingProduct.hsn || defaultFormData.hsnCode,
      });
      setCurrentStep(1);
      setLoadingStates((current) => ({ ...current, error: null, isSuccess: false }));
      return;
    }

    resetState();
  }, [editingProduct, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedProductName(formData.productName.trim());
    }, 350);

    return () => window.clearTimeout(timer);
  }, [formData.productName]);

  useEffect(() => {
    if (!debouncedProductName || currentStep < 4) return;

    let cancelled = false;
    const requestId = ++validationRequestId.current;

    const runValidation = async () => {
      setLoadingStates((current) => ({ ...current, isValidatingHsn: true }));
      try {
        const liveResult = await classifyInventoryProduct(debouncedProductName);
        if (cancelled || requestId !== validationRequestId.current) return;

        if (liveResult) {
          setFormData((current) => ({
            ...current,
            liveEngineData: liveResult,
            hsnCode: liveResult.hsnCode,
          }));
        } else {
          const fallback = getComputedAuditTraceFallback(debouncedProductName);
          setFormData((current) => ({
            ...current,
            liveEngineData: {
              hsnCode: getDetectedHsnFallback(debouncedProductName),
              rationale: fallback.statutory_rationale,
              confidence: 70,
              matrix: fallback.logic_trace,
              griSequence: fallback.gri_sequence,
            },
            hsnCode: getDetectedHsnFallback(debouncedProductName),
          }));
        }
      } finally {
        if (!cancelled) {
          setLoadingStates((current) => ({ ...current, isValidatingHsn: false }));
        }
      }
    };

    void runValidation();

    return () => {
      cancelled = true;
    };
  }, [currentStep, debouncedProductName]);

  const hsnFallback = useMemo(() => getDetectedHsnFallback(formData.productName), [formData.productName]);

  const updateFormData = <K extends keyof FormDataState>(field: K, value: FormDataState[K]) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleFileUpload = async (file: File, docType: string) => {
    if (!file || !activeFirmId) return null;

    setLoadingStates((current) => ({ ...current, isUploading: true, error: null }));
    try {
      const result = await uploadVerificationAsset({ firmId: activeFirmId, docType, file });
      if (!result.ok) {
        throw new Error(result.error || "Verification upload failed.");
      }
      updateFormData("productImageUrl", result.data?.publicUrl || "");
      return result.data?.publicUrl || null;
    } catch (error: any) {
      setLoadingStates((current) => ({ ...current, error: error?.message || "Upload failed." }));
      throw error;
    } finally {
      setLoadingStates((current) => ({ ...current, isUploading: false }));
    }
  };

  const runClassification = async () => {
    setLoadingStates((current) => ({ ...current, isAnalyzing: true, error: null }));

    try {
      const liveResult = await classifyInventoryProduct(formData.productName);

      if (liveResult) {
        setFormData((current) => ({
          ...current,
          liveEngineData: liveResult,
          hsnCode: liveResult.hsnCode,
        }));
      } else {
        const fallback = getComputedAuditTraceFallback(formData.productName);
        const fallbackHsn = getDetectedHsnFallback(formData.productName);
        setFormData((current) => ({
          ...current,
          liveEngineData: {
            hsnCode: fallbackHsn,
            rationale: fallback.statutory_rationale,
            confidence: 70,
            matrix: fallback.logic_trace,
            griSequence: fallback.gri_sequence,
          },
          hsnCode: fallbackHsn,
        }));
      }
    } catch (error: any) {
      setLoadingStates((current) => ({ ...current, error: error?.message || 'Classification failed.' }));
    } finally {
      setLoadingStates((current) => ({ ...current, isAnalyzing: false }));
    }
  };

  const nextStep = async () => {
    if (currentStep === 1) {
      setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      setCurrentStep(3);
      return;
    }

    if (currentStep === 3) {
      await runClassification();
      setCurrentStep(4);
      return;
    }

    await validateAndFinalize();
  };

  const prevStep = () => {
    setCurrentStep((current) => Math.max(1, current - 1) as WizardStep);
  };

  const handleManualAudit = async () => {
    setLoadingStates((current) => ({ ...current, isSubmitting: true, error: null }));
    try {
      const result = await requestHsnAudit({
        firmId: activeFirmId,
        productName: formData.productName.trim(),
        notes: `Manual verification requested for product asset name: ${formData.productName.trim()}`,
      });

      if (!result.ok) throw new Error(result.error || "Failed to file manual verification ticket.");
      setLoadingStates((current) => ({ ...current, isSuccess: true }));
      if (activeFirmSlug) await fetchDashboardData(activeFirmSlug);
      setTimeout(() => onClose(), 2000);
    } catch (error: any) {
      setLoadingStates((current) => ({ ...current, error: error?.message || "Failed to file manual verification ticket." }));
    } finally {
      setLoadingStates((current) => ({ ...current, isSubmitting: false }));
    }
  };

  const validateAndFinalize = async () => {
    if (!formData.productName.trim()) return;

    setLoadingStates((current) => ({ ...current, isSubmitting: true, error: null }));
    try {
      const liveEngineData = formData.liveEngineData;
      const hsnToUse = liveEngineData?.hsnCode || hsnFallback;
      const auditTraceToUse = liveEngineData
        ? {
            tariff_line: liveEngineData.hsnCode.replace(/\./g, ""),
            statutory_rationale: liveEngineData.rationale,
            confidence: liveEngineData.confidence,
            logic_trace: liveEngineData.matrix,
            gri_sequence: liveEngineData.griSequence,
          }
        : getComputedAuditTraceFallback(formData.productName);

      const payload = {
        firmId: activeFirmId,
        name: formData.productName.trim(),
        hsnCode: hsnToUse,
        material: formData.materials,
        journey: formData.journey,
        imageUrl: formData.productImageUrl || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",
        auditTrace: JSON.stringify(auditTraceToUse),
        tradeTerms: formData.tradeTerms,
      };

      if (editingProduct?.id) {
        const result = await updateProductRecord(editingProduct.id, {
          firmId: activeFirmId,
          name: payload.name,
          hsnCode: payload.hsnCode,
          material: payload.material,
          journey: payload.journey,
          imageUrl: payload.imageUrl,
          auditTrace: payload.auditTrace,
          tradeTerms: payload.tradeTerms,
        });

        if (!result.ok) throw new Error(result.error || "Failed to update product record.");
        await updateProduct(editingProduct.id, {
          name: payload.name,
          hsn_code: payload.hsnCode,
          material: payload.material,
          journey: payload.journey,
          image_url: payload.imageUrl,
          audit_trace: payload.auditTrace,
          trade_terms: payload.tradeTerms,
        });
      } else {
        const result = await insertProductRecord(payload);
        if (!result.ok) throw new Error(result.error || "Failed to persist product record.");
        await addProductToInventory({
          ...payload,
          hsn_code: payload.hsnCode,
          image_url: payload.imageUrl,
          audit_trace: payload.auditTrace,
        });
      }

      setLoadingStates((current) => ({ ...current, isSuccess: true }));
      if (activeFirmSlug) await fetchDashboardData(activeFirmSlug);
      setTimeout(() => onClose(), 2000);
    } catch (error: any) {
      setLoadingStates((current) => ({ ...current, error: error?.message || "Failed to persist inventory row." }));
    } finally {
      setLoadingStates((current) => ({ ...current, isSubmitting: false }));
    }
  };

  const handlers = {
    nextStep,
    prevStep,
    submit: validateAndFinalize,
    requestManualAudit: handleManualAudit,
    uploadFile: handleFileUpload,
    continueFromStep3: runClassification,
    setStep: (step: WizardStep) => setCurrentStep(step),
    reset: resetState,
  };

  return {
    currentStep,
    formData,
    updateFormData,
    loadingStates,
    handlers,
  };
}
