import { z } from "zod";

export class DataIntegrityError extends Error {
  constructor(message: string, public originalError?: any) {
    super(message);
    this.name = 'DataIntegrityError';
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. FIRM SCHEMA
export const FirmSchema = z.object({
  id: z.string().uuid(),
  created_at: z.string().optional(),
  slug: z.string().min(1),
  name: z.string().min(1),
  iec_code: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  deals_in: z.string().nullable().optional(),
  markets: z.string().nullable().optional(),
  identity_anchored: z.boolean().optional().default(false),
  iec_status: z.string().optional().default('active'),
});

// ─────────────────────────────────────────────────────────────────────────────
// 2. PRODUCT SCHEMA (The Dossier Source of Truth)
// ─────────────────────────────────────────────────────────────────────────────
export const ProductSchema = z.object({
  id: z.string().uuid(),
  created_at: z.string().optional(),
  updated_at: z.string().nullable().optional(),
  firm_id: z.string().uuid(),
  
  // Root Identity
  name: z.string().min(1),
  subtitle: z.string().nullable().optional(),
  hsn_code: z.string().min(1),
  export_sku: z.string().nullable().optional(),
  product_family: z.string().nullable().optional(),
  revision: z.string().nullable().optional(),
  last_verified: z.string().nullable().optional(),
  
  // Assets & State
  images: z.array(z.string()).nullable().optional().default([]),
  image_url: z.string().nullable().optional(),
  hsn_confidence: z.number().int().nullable().optional(),
  hsn_status: z.string().nullable().optional().default('pending'),
  audit_trace: z.string().nullable().optional(),
  
  // Deep Module Data: trade_terms
  trade_terms: z.object({
    commercial: z.object({
      moq: z.number().optional(),
      moqUnit: z.string().optional(),
      countryOfOrigin: z.string().optional(),
      priceIndication: z.object({
        currency: z.string(),
        range: z.tuple([z.number(), z.number()]),
        unit: z.string()
      }).optional(),
      samplePolicy: z.object({
        cost: z.number().optional()
      }).optional()
    }).optional(),
    
    aiLayer: z.object({
      inventoryAgent: z.object({ status: z.enum(["live", "syncing", "offline"]), lastSync: z.string() }).optional(),
      hsnAgent: z.object({ confidence: z.number().optional(), rulesApplied: z.array(z.string()).optional(), flagged: z.boolean() }).optional(),
      complianceAgent: z.object({ score: z.number(), flagged: z.boolean(), issues: z.array(z.string()).optional() }).optional(),
      riskAgent: z.object({ overallRisk: z.enum(["low", "medium", "high"]), signals: z.array(z.string()) }).optional(),
      logisticsAgent: z.object({ routeOptimized: z.boolean(), savings: z.string() }).optional(),
      commercialAgent: z.object({ pricingValidated: z.boolean(), marketRateDeviation: z.string() }).optional()
    }).optional(),
    
    trade_intelligence: z.object({
      hsnCode: z.string().optional(),
      chapter: z.string().optional(),
      hsnConfidence: z.number().optional(),
      exportValueUsd: z.number().optional(),
      targetMarkets: z.array(z.string()).optional(),
      griRulesApplied: z.array(z.string()).optional(),
      agentEkayanVersion: z.string().optional()
    }).optional(),
    
    logistics: z.object({
      nearestPort: z.string().optional(),
      portCode: z.string().optional(),
      containerUtilization: z.string().optional(),
      freightEstimateUsd: z.number().optional()
    }).optional(),
    
    trade_passport: z.object({
      passportId: z.string().optional(),
      exportReadyScore: z.number().optional(),
      issueDate: z.string().optional(),
      validityMonths: z.number().optional(),
      aiGenerated: z.boolean().optional(),
      versionHistory: z.array(z.object({
        version: z.string(),
        date: z.string(),
        changes: z.string()
      })).optional()
    }).optional()
  }).nullable().optional(),
  
  // Deep Module Data: material_specs
  material_specs: z.object({
    engineering: z.object({
      primaryMaterial: z.string().optional(),
      secondaryMaterials: z.array(z.string()).optional(),
      weight: z.object({ value: z.number().optional(), unit: z.string().optional() }).optional(),
      dimensions: z.object({ l: z.number().optional(), w: z.number().optional(), h: z.number().optional(), unit: z.string().optional() }).optional(),
      manufacturingProcess: z.string().optional()
    }).optional(),
    manufacturing: z.object({
      monthlyCapacityUnits: z.number().optional(),
      annualCapacityUnits: z.number().optional(),
      leadTimeDays: z.object({ standard: z.number() }).optional(),
      capabilities: z.array(z.string()).optional(),
      customizationOptions: z.array(z.string()).optional()
    }).optional(),
    
    manufacturerCapability: z.object({
      partnerName: z.string().optional(),
      partnerId: z.string().optional(),
      machineCount: z.number().optional(),
      workerCount: z.number().optional(),
      factoryAreaSqft: z.number().optional()
    }).optional(),
    
    compliance: z.object({
      lastAuditDate: z.string().optional()
    }).optional()
  }).nullable().optional()
});

// ─────────────────────────────────────────────────────────────────────────────
// 3. LEAD SCHEMA
// ─────────────────────────────────────────────────────────────────────────────
export const LeadSchema = z.object({
  id: z.string().uuid().optional(),
  created_at: z.string().optional(),
  product_id: z.string().uuid().optional(),
  buyer_name: z.string().min(1),
  buyer_company: z.string().nullable().optional(),
  buyer_email: z.string().email(),
  intent_signals: z.record(z.string(), z.any()).optional().default({}),
  status: z.string().optional().default('new'),
});

// ─────────────────────────────────────────────────────────────────────────────
// 4. ORDER SCHEMA (Transaction-First OS)
// ─────────────────────────────────────────────────────────────────────────────
export const OrderSchema = z.object({
  id: z.string().uuid().optional(),
  created_at: z.string().optional(),
  order_number: z.string(),
  firm_id: z.string().uuid(),
  product_id: z.string().uuid(),
  lead_id: z.string().uuid().nullable().optional(),
  buyer_company: z.string(),
  buyer_country: z.string(),
  order_value_usd: z.number(),
  currency: z.string().default('USD'),
  stage: z.enum([
    'identified', 'contacted', 'demo done', 'sample sent', 'proforma sent', 
    'negotiating', 'po received', 'in production', 'qc passed', 'shipped', 'closed'
  ]).default('identified'),
  facilitation_fee_bps: z.number().int().nullable().optional(),
  facilitation_fee_usd: z.number().nullable().optional(),
  milestones: z.array(z.object({
    event: z.string(),
    ts: z.string(),
    actor: z.string(),
    doc_ref: z.string().optional(),
    amount_usd: z.number().optional(),
    fee_locked_bps: z.number().optional()
  }).passthrough()).default([]),
});

// ─────────────────────────────────────────────────────────────────────────────
// 5. HSN CLASSIFICATION HISTORY SCHEMA (Immutable Event Ledger)
// ─────────────────────────────────────────────────────────────────────────────
export const HSNClassificationHistorySchema = z.object({
  id: z.string().uuid().optional(),
  product_id: z.string().uuid(),
  classified_at: z.string().optional(),
  hsn_code: z.string(),
  gri_rule_applied: z.string(),
  confidence: z.number().int(),
  reasoning: z.string(),
  classifier_version: z.string(),
  superseded: z.boolean().default(false)
});

// ─────────────────────────────────────────────────────────────────────────────
// 6. FIRM TRUST SCORE SCHEMA (Computed View)
// ─────────────────────────────────────────────────────────────────────────────
export const FirmTrustScoreSchema = z.object({
  firm_id: z.string().uuid(),
  name: z.string(),
  completed_orders: z.number().int(),
  clean_orders: z.number().int(),
  avg_response_hours: z.number().nullable(),
  unique_buyers_served: z.number().int(),
  repeat_order_count: z.number().int(),
  trust_score: z.number(),
  trust_tier: z.enum(['Verified Gold', 'Verified', 'Onboarded'])
});

// ─────────────────────────────────────────────────────────────────────────────
// 7. FEE RATE CARD SCHEMA (Dynamic Tiering)
// ─────────────────────────────────────────────────────────────────────────────
export const FeeRateCardSchema = z.object({
  id: z.string().uuid().optional(),
  created_at: z.string().optional(),
  min_value: z.number(),
  max_value: z.number().nullable().optional(),
  rate_bps: z.number().int().min(0)
});

// ─────────────────────────────────────────────────────────────────────────────
// 8. COMMUNICATION SCHEMAS
// ─────────────────────────────────────────────────────────────────────────────
export const AgentChatSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string()
  })),
  dossierData: z.record(z.string(), z.any()).nullable().optional(),
  isVoice: z.boolean().optional()
}).passthrough();

export const LeadCaptureSchema = z.object({
  email: z.string().email()
}).passthrough();
