-- 1. Create the `sourcing_leads` table to store extracted JSON data
CREATE TABLE public.sourcing_leads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    product TEXT,
    volume TEXT,
    target_price TEXT,
    compliance_needs TEXT,
    is_audit BOOLEAN DEFAULT false,
    file_url TEXT,
    raw_json JSONB
);

-- 2. Create the `sourcing_docs` storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('sourcing_docs', 'sourcing_docs', true);

-- 3. Set up Storage Policies for `sourcing_docs`
-- Allow public uploads (assuming an anonymous public setup for V1)
CREATE POLICY "Allow public uploads to sourcing_docs"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'sourcing_docs');

-- Allow public viewing of files
CREATE POLICY "Allow public viewing of sourcing_docs"
ON storage.objects FOR SELECT
USING (bucket_id = 'sourcing_docs');

-- ==========================================
-- EKAYAN AGENT LEAD CAPTURE
-- ==========================================

-- 4. Create the `ekayan_leads` table to store Ekayan AI leads and full chat logs
CREATE TABLE public.ekayan_leads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    email TEXT NOT NULL,
    product TEXT,
    sku TEXT,
    chat_log TEXT,
    is_voice BOOLEAN DEFAULT false
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.ekayan_leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous/public insertions from the API
CREATE POLICY "Allow public inserts into ekayan_leads" 
ON public.ekayan_leads FOR INSERT 
TO public, anon
WITH CHECK (true);

-- Only allow authenticated admin to view leads
CREATE POLICY "Allow authenticated selects from ekayan_leads"
ON public.ekayan_leads FOR SELECT
TO authenticated
USING (true);
