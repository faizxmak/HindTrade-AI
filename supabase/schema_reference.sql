-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.firms (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  iec_code text,
  trust_score integer NOT NULL DEFAULT 50,
  location text,
  banner_url text,
  established integer,
  years_in_trade integer,
  global_rank text,
  deals_in text,
  markets text,
  shipments text,
  net_worth text,
  udin text,
  user_id uuid,
  global_presence jsonb DEFAULT '[]'::jsonb,
  domestic_presence jsonb DEFAULT '{"states": [], "isPanIndia": false}'::jsonb,
  iec_status text DEFAULT 'PENDING'::text CHECK (iec_status = ANY (ARRAY['PENDING'::text, 'VERIFIED'::text, 'FAILED'::text, 'REJECTED'::text])),
  sovereign_trust_score integer DEFAULT 0,
  identity_anchored boolean DEFAULT false,
  created_by uuid,
  established_year integer,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT firms_pkey PRIMARY KEY (id),
  CONSTRAINT firms_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  firm_id uuid NOT NULL,
  name text NOT NULL,
  hsn_code text NOT NULL,
  material jsonb,
  journey jsonb,
  image_url text,
  audit_trace text,
  updated_at timestamp with time zone DEFAULT now(),
  trade_terms jsonb DEFAULT '{"moq": "500 units", "incoterms": "FOB", "payment_terms": "L/C at sight (Letter of Credit)", "lead_time_days": 45, "port_of_loading": "Mundra Port (INMUN1)", "logistics_partner": "Maersk / DHL Global Forwarding"}'::jsonb,
  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_firm_id_fkey FOREIGN KEY (firm_id) REFERENCES public.firms(id)
);

CREATE TABLE public.certifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  firm_id uuid NOT NULL,
  name text NOT NULL,
  status text NOT NULL DEFAULT 'pending'::text CHECK (status = ANY (ARRAY['verified'::text, 'pending'::text, 'expired'::text, 'active'::text])),
  file_url text,
  hash text,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT certifications_pkey PRIMARY KEY (id),
  CONSTRAINT certifications_firm_id_fkey FOREIGN KEY (firm_id) REFERENCES public.firms(id)
);

CREATE TABLE public.leads (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  firm_id uuid NOT NULL,
  buyer_name text,
  inquiry_text text,
  contact_email text,
  product_context text,
  CONSTRAINT leads_pkey PRIMARY KEY (id),
  CONSTRAINT leads_firm_id_fkey FOREIGN KEY (firm_id) REFERENCES public.firms(id)
);

CREATE TABLE public.verifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  firm_id uuid NOT NULL,
  document_type text NOT NULL,
  document_url text,
  status text DEFAULT 'PENDING'::text CHECK (status = ANY (ARRAY['UNDER_REVIEW'::text, 'APPROVED'::text, 'REJECTED'::text, 'PENDING'::text])),
  reviewed_by uuid,
  comments text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT verifications_pkey PRIMARY KEY (id),
  CONSTRAINT verifications_firm_id_fkey FOREIGN KEY (firm_id) REFERENCES public.firms(id)
);
