import { useState, useEffect } from "react";
import type { ShowroomProduct } from "@/types/trade-asset";

export function useTradeDossier(product: ShowroomProduct | null, onClose: () => void) {
  const [moqValue, setMoqValue] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setMoqValue(product.commercial?.moq || 100);
      setUploadedFile(null);
      setDragOver(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleEscrowRequest = () => {
    alert(`Escrow request logged for ${product?.name}. Quantity: ${moqValue}`);
  };

  return {
    moqValue,
    setMoqValue,
    dragOver,
    setDragOver,
    uploadedFile,
    setUploadedFile,
    handleEscrowRequest
  };
}
