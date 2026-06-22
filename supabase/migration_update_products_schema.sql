-- =============================================================================
-- MIGRATION: UPDATE PRODUCTS SCHEMA FOR DIGITAL INVENTORY
-- Adds images[], hsn_confidence, hsn_status, material_specs, moq, updated_at
-- =============================================================================

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS hsn_confidence INTEGER,
  ADD COLUMN IF NOT EXISTS hsn_status TEXT DEFAULT 'pending' CHECK (hsn_status IN ('pending', 'confirmed', 'flagged_for_review')),
  ADD COLUMN IF NOT EXISTS material_specs JSONB,
  ADD COLUMN IF NOT EXISTS moq TEXT,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_products_modtime()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS trg_update_products_modtime ON public.products;
CREATE TRIGGER trg_update_products_modtime
BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE PROCEDURE update_products_modtime();
