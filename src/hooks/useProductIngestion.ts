import { useState } from 'react';
import { uploadProductImage, deleteProductImage, classifyInventoryProduct } from '@/lib/services/inventory.service';
import { useProductStore } from '@/lib/store';
import { isConfigured } from '@/lib/supabase';
import { ProductType } from '@/components/dashboard/ProductCard';

interface MaterialSpec {
  name: string;
  percentage: number;
}

export function useProductIngestion() {
  const [isIngesting, setIsIngesting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ingestProduct = async (
    firmId: string,
    name: string,
    materialSpecs: MaterialSpec[],
    moq: string,
    file: File | null
  ) => {
    setIsIngesting(true);
    setError(null);

    const tempId = `temp-${Date.now()}`;
    const prevInventory = useProductStore.getState().inventory;
    const prevFirmDetails = useProductStore.getState().firmDetails;

    // 1. Optimistic Update
    const optimisticProduct: ProductType = {
      id: tempId,
      name,
      hsn: '',
      hsn_status: 'pending',
      image: file ? URL.createObjectURL(file) : 'https://images.unsplash.com/photo-1486401899868-87e8d3931e5e?w=800&q=80',
      materials: materialSpecs,
      trade_terms: { incoterms: 'FOB', moq, payment_terms: 'TT', logistics_partner: 'Standard', port_of_loading: 'Default', lead_time_days: 14 }
    };

    useProductStore.setState((state) => ({
      inventory: [optimisticProduct, ...state.inventory],
      firmDetails: {
        ...state.firmDetails,
        products: [optimisticProduct, ...(state.firmDetails?.products || [])]
      }
    }));

    let uploadedImageUrl: string | null = null;
    let insertedProductId: string | void = undefined;

    try {
      // 2. Image Upload
      if (isConfigured && file) {
        const uploadResult = await uploadProductImage({ firmId, file });
        if (!uploadResult.ok || !uploadResult.data) {
          throw new Error(uploadResult.error || 'Image upload failed');
        }
        uploadedImageUrl = uploadResult.data.publicUrl;
      }

      // 3. Database Row Creation
      if (isConfigured) {
        const payload = {
          name,
          hsn_code: '',
          hsn_status: 'pending',
          material: materialSpecs,
          image_url: uploadedImageUrl,
          audit_trace: 'Product ingested via digital inventory modal',
          trade_terms: { incoterms: 'FOB', moq, payment_terms: 'TT', logistics_partner: 'Standard', port_of_loading: 'Default', lead_time_days: 14 },
        };

        // Clean up optimistic state before making the real store call
        useProductStore.setState({
          inventory: prevInventory,
          firmDetails: prevFirmDetails
        });
        
        insertedProductId = await useProductStore.getState().addProductToInventory(payload);
        
        // Wait, if addProductToInventory fails, it will throw an error, which we catch here.
        // But wait! Does addProductToInventory handle the image_url? Yes, it accepts it.
        // Wait, addProductToInventory might do its own insert. Does it use the correct schema?
        // Let's check. Yes, it inserts into `products`.
      } else {
        await new Promise(r => setTimeout(r, 800));
        // Keep the optimistic state as permanent in memory
        optimisticProduct.image = uploadedImageUrl || optimisticProduct.image;
        insertedProductId = optimisticProduct.id;
      }

      // Background Ekayan HSN Classification (Non-blocking)
      if (insertedProductId) {
        (async () => {
          try {
            const result = await classifyInventoryProduct(name);
            if (result) {
              const status = result.confidence >= 85 ? 'confirmed' : 'flagged_for_review';
              await useProductStore.getState().updateProduct(insertedProductId as string, {
                hsn_code: result.hsnCode,
                hsn_confidence: result.confidence,
                hsn_status: status,
                audit_trace: JSON.stringify({
                  tariff_line: result.hsnCode.replace(/\./g, ""),
                  statutory_rationale: result.rationale,
                  confidence: result.confidence,
                  logic_trace: result.matrix,
                  gri_sequence: result.griSequence,
                })
              });
            }
          } catch (e) {
            console.error("Background classification failed:", e);
          }
        })();
      }

      setIsIngesting(false);
      return true;

    } catch (err: unknown) {
      // Rollback Optimistic State
      useProductStore.setState({
        inventory: prevInventory,
        firmDetails: prevFirmDetails
      });

      // Cleanup Orphaned Image
      if (uploadedImageUrl) {
        try {
          await deleteProductImage(uploadedImageUrl);
        } catch (cleanupErr) {
          console.error("Cleanup failed:", cleanupErr);
        }
      }

      setError(err instanceof Error ? err.message : 'Failed to ingest product');
      setIsIngesting(false);
      return false;
    }
  };

  return { ingestProduct, isIngesting, error };
}
