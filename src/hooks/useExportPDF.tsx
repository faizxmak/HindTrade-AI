"use client";

import { useState } from 'react';
import type { ShowroomProduct } from '@/types/trade-asset';

export function useExportPDF() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateAndDownloadPDF = async (product: ShowroomProduct) => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product })
      });

      if (!response.ok) {
        throw new Error('Failed to generate PDF on server. Please try again.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      const safeName = product.name ? product.name.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'product';
      link.download = `HindTrade_Passport_${safeName}.pdf`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error('PDF Generation failed:', err);
      setError(err.message || 'Failed to generate PDF');
      alert('PDF Error: ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return { generateAndDownloadPDF, isGenerating, error };
}
