import { useState, useCallback, useRef, useEffect } from 'react';
import { useProductStore } from '@/lib/store';

export function useFieldSync(firmSlug: string | undefined) {
  const { firmDetails, updateProfileStats } = useProductStore();
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [isPendingMutation, setIsPendingMutation] = useState(false);
  const mutationQueueRef = useRef<{ field: string; value: any }[]>([]);
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const clearErrorTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      if (clearErrorTimerRef.current) clearTimeout(clearErrorTimerRef.current);
    };
  }, []);

  const handleFieldSync = useCallback(
    async (fieldName: string, rawValue: string) => {
      if (!firmSlug || !firmDetails?.slug) {
        console.warn("No firm slug available; mutation blocked.");
        return;
      }

      const trimmed = rawValue.trim();

      let currentValue: string | number | undefined | boolean = firmDetails[fieldName as keyof typeof firmDetails] as string | number | undefined | boolean;
      if (fieldName === "moq") {
        currentValue = firmDetails.domestic_presence?.moq;
      } else if (fieldName === "customs_chapter") {
        currentValue = firmDetails.domestic_presence?.customs_chapter;
      } else if (fieldName === "factory_area") {
        currentValue = firmDetails.factory_area; 
      }
      
      if (currentValue === trimmed || (typeof currentValue === "number" && String(currentValue) === trimmed)) {
        return;
      }

      let finalValue: string | number | boolean = trimmed;
      if (fieldName === "years_in_trade" || fieldName === "established" || fieldName === "trust_score") {
        const parsed = parseInt(trimmed, 10);
        if (isNaN(parsed)) {
          setSaveState("error");
          if (clearErrorTimerRef.current) clearTimeout(clearErrorTimerRef.current);
          clearErrorTimerRef.current = setTimeout(() => setSaveState("idle"), 2000);
          console.error(`[Schema Validation] ${fieldName} must be a valid integer. Received: ${trimmed}`);
          return;
        }
        finalValue = parsed;
      }

      if (isPendingMutation) {
        mutationQueueRef.current.push({ field: fieldName, value: finalValue });
        return;
      }

      setSaveState("saving");
      setIsPendingMutation(true);

      try {
        await updateProfileStats({ [fieldName]: finalValue } as Partial<typeof firmDetails>);
        setSaveState("success");

        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => setSaveState("idle"), 1500);

        if (mutationQueueRef.current.length > 0) {
          const next = mutationQueueRef.current.shift();
          if (next) {
            setTimeout(() => {
              void handleFieldSync(next.field, String(next.value));
            }, 100);
          }
        }
      } catch (error) {
        console.error("Critical Mutation Failure:", error);
        setSaveState("error");
        if (clearErrorTimerRef.current) clearTimeout(clearErrorTimerRef.current);
        clearErrorTimerRef.current = setTimeout(() => setSaveState("idle"), 2000);
      } finally {
        setIsPendingMutation(false);
      }
    },
    [firmDetails, firmSlug, updateProfileStats, isPendingMutation]
  );

  return {
    handleFieldSync,
    saveState,
    isPendingMutation,
  };
}
