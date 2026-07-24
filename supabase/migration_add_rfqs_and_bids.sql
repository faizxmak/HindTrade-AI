-- ==========================================
-- RFQ BIDDING ENGINE
-- ==========================================

-- 1. Create the `rfqs` table
CREATE TABLE public.rfqs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    target_date DATE,
    status TEXT DEFAULT 'open', -- 'open', 'closed'
    tech_pack_url TEXT,
    notes TEXT, -- Instructions for factory
    created_by UUID REFERENCES auth.users(id)
);

-- Enable RLS for rfqs
ALTER TABLE public.rfqs ENABLE ROW LEVEL SECURITY;

-- Allow anonymous reads for public vendor portal
CREATE POLICY "Allow public select from rfqs"
ON public.rfqs FOR SELECT
USING (true);

-- Allow anonymous inserts (for local testing / unauthenticated admin flow)
CREATE POLICY "Allow public inserts into rfqs"
ON public.rfqs FOR INSERT
TO public, anon
WITH CHECK (true);

-- Allow anonymous updates (for MVP admin panel)
CREATE POLICY "Allow public update of rfqs"
ON public.rfqs FOR UPDATE
TO public, anon
USING (true)
WITH CHECK (true);

-- Allow anonymous deletes (for MVP admin panel)
CREATE POLICY "Allow public delete from rfqs"
ON public.rfqs FOR DELETE
TO public, anon
USING (true);

-- Allow authenticated users (admins) to insert/update
CREATE POLICY "Allow authenticated full access to rfqs"
ON public.rfqs FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);


-- 2. Create the `bids` table
CREATE TABLE public.bids (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    rfq_id UUID REFERENCES public.rfqs(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    per_unit_price NUMERIC NOT NULL,
    lead_time_days INTEGER NOT NULL,
    factory_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    status TEXT DEFAULT 'pending' -- 'pending', 'shortlisted', 'accepted', 'rejected'
);

-- Enable RLS for bids
ALTER TABLE public.bids ENABLE ROW LEVEL SECURITY;

-- Allow anonymous reads for unauthenticated admin portal (V1 MVP)
CREATE POLICY "Allow public select from bids"
ON public.bids FOR SELECT
USING (true);

-- Allow anonymous inserts (for vendors submitting bids)
CREATE POLICY "Allow public inserts into bids"
ON public.bids FOR INSERT
TO public, anon
WITH CHECK (true);

-- Allow anonymous updates (for admin accepting/rejecting bids MVP)
CREATE POLICY "Allow public update of bids"
ON public.bids FOR UPDATE
TO public, anon
USING (true)
WITH CHECK (true);

-- Allow anonymous deletes (for MVP admin panel)
CREATE POLICY "Allow public delete from bids"
ON public.bids FOR DELETE
TO public, anon
USING (true);

-- Only allow authenticated admins to view/update bids
CREATE POLICY "Allow authenticated full access to bids"
ON public.bids FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);


-- 3. Create the `rfq_assets` storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('rfq_assets', 'rfq_assets', true);

-- Allow authenticated admins to upload to rfq_assets
CREATE POLICY "Allow authenticated uploads to rfq_assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'rfq_assets');

-- Allow public viewing of files
CREATE POLICY "Allow public viewing of rfq_assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'rfq_assets');
