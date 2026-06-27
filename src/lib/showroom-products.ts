// ════════════════════════════════════════════════════════════════════════════════
// FILE: src/lib/showroom-products.ts
// HindTrade AI — Showroom V3 — Trade Asset Data Model
// Mental model: Bloomberg Terminal × Palantir × NATO Procurement
// ════════════════════════════════════════════════════════════════════════════════

// ── CORE TRADE ASSET INTERFACE ───────────────────────────────────────────────

export interface TradeAsset {
  // ── 01 Industrial Identity ──────────────────────────────────────────────────
  id: string;
  slug: string;
  exportSku: string;           // e.g. "HT-SG-BG-001-REV3"
  name: string;                // display name
  subtitle: string;            // engineering subtitle
  productFamily: string;       // e.g. "Batting Gloves"
  industryId: string;          // maps to INDUSTRIES[]
  sectorId: string;            // maps to SECTORS[]
  revision: string;            // e.g. "REV-3"
  exportStatus: "active" | "pending-certification" | "restricted";
  lastVerified: string;        // ISO date

  // ── 02 Engineering ──────────────────────────────────────────────────────────
  engineering: {
    primaryMaterial: string;
    secondaryMaterials: string[];
    weight: { value: number; unit: "g" | "kg" };
    dimensions: { l: number; w: number; h: number; unit: "mm" | "cm" };
    tolerance: string;
    packagingType: string;
    unitsPerCarton: number;
    cartonWeight: number;       // kg
    manufacturingProcess: string[];
  };

  // ── 03 Trade Intelligence ────────────────────────────────────────────────────
  tradeIntelligence: {
    hsnCode: string;
    chapter: string;
    hsnConfidence: number;       // 0–100
    agentEkayanVersion: string;
    countryRestrictions: { country: string; type: "ban" | "duty" | "quota" }[];
    tradeRisks: { label: string; severity: "low" | "medium" | "high" }[];
    exportValueUsd: number;      // last 12mo
    targetMarkets: string[];
    griRulesApplied: string[];
  };

  // ── 04 Manufacturing ────────────────────────────────────────────────────────
  manufacturing: {
    annualCapacityUnits: number;
    monthlyCapacityUnits: number;
    leadTimeDays: { standard: number; rush: number };
    capabilities: ("OEM" | "ODM" | "PrivateLabel")[];
    customizationOptions: string[];
    factoryNode: string;
  };

  // ── 05 Compliance ────────────────────────────────────────────────────────────
  compliance: {
    certificates: {
      name: string;
      issuedBy: string;
      validUntil: string;
      documentRef: string;
      status: "active" | "expiring" | "expired";
    }[];
    testingStandards: string[];
    inspectionReadiness: "immediately" | "2-weeks" | "custom";
    lastAuditDate: string;
    factoryVerified: boolean;
    verifiedBy: "HindTrade AI";
    inspectionTimeline: { event: string; date: string; status: "completed" | "scheduled" | "pending" }[];
  };

  // ── 06 Commercial ────────────────────────────────────────────────────────────
  commercial: {
    moq: number;
    moqUnit: string;
    samplePolicy: { available: boolean; cost: string; leadDays: number };
    paymentTerms: string[];
    incoterms: string[];
    countryOfOrigin: string;
    priceIndication: { currency: "USD"; range: [number, number]; unit: string };
    escrowModel: string;
  };

  // ── 07 Logistics ─────────────────────────────────────────────────────────────
  logistics: {
    containerUtilization: { type: "20ft" | "40ft"; units: number; cbm: number; fillRate: number };
    freightEstimateUsd: { hamburg: number; rotterdam: number; losAngeles: number; dubai: number };
    nearestPort: string;
    portCode: string;
    transitDays: { hamburg: number; rotterdam: number; losAngeles: number; dubai: number };
    hsCode_eu: string;
    packagingNotes: string;
  };

  // ── 08 Trade Passport ────────────────────────────────────────────────────────
  tradePassport: {
    aiGenerated: boolean;
    passportId: string;         // e.g. "HT-TP-2025-00421"
    exportReadyScore: number;   // 0–100
    versionHistory: { version: string; date: string; changes: string }[];
    downloadable: boolean;
    issueDate: string;
    validityMonths: number;
  };

  // ── 09 Manufacturer Capability ───────────────────────────────────────────────
  manufacturerCapability: {
    partnerId: string;
    partnerName: string;
    yearsInOperation: number;
    machineCount: number;
    workerCount: number;
    factoryAreaSqft: number;
    verified: boolean;
    verificationDate: string;
    qualityYield: string;       // e.g. "98.7%"
    himrockExportsData: boolean;
    certifications: string[];
  };

  // ── 10 AI Layer ───────────────────────────────────────────────────────────────
  aiLayer: {
    inventoryAgent: { status: "live" | "syncing" | "offline"; lastSync: string };
    hsnAgent: { confidence: number; rulesApplied: string[]; flagged: boolean };
    complianceAgent: { flagged: boolean; issues: string[]; score: number };
    riskAgent: { overallRisk: "low" | "medium" | "high"; signals: string[] };
    logisticsAgent: { routeOptimized: boolean; savings: string };
    commercialAgent: { pricingValidated: boolean; marketRateDeviation: string };
  };

  // ── Visual / Media ────────────────────────────────────────────────────────────
  images: string[];
  gallery?: string[];
  heroImage: string;
  blueprintSvg?: string;        // engineering blueprint overlay concept

  // ── Legacy compat (do not use in new components) ──────────────────────────────
  /** @deprecated use tradeIntelligence.hsnCode */
  hsnCode?: string;
  /** @deprecated use commercial.incoterms[0] */
  incoterm?: string;
  /** @deprecated use commercial.moq */
  moqMin?: number;
  moqMax?: number;
  /** @deprecated use manufacturing.leadTimeDays */
  sla?: string;
  /** @deprecated use compliance.certificates */
  certification?: string;
  importDuty?: string;
  category?: string;
  tier?: string;
  grade?: string;
  chapter?: string;
  shell?: string;
  core?: string;
  weight?: string;
  circumference?: string;
  factoryNode?: string;
  escrowModel?: string;
  imagePath?: string;
}

// ── FACTORY FUNCTION (avoid 600-line repetition) ──────────────────────────────

function createTradeAsset(overrides: Partial<TradeAsset> & Pick<TradeAsset, "id" | "slug" | "exportSku" | "name" | "subtitle" | "industryId" | "sectorId" | "productFamily">): TradeAsset {
  return {
    revision: "REV-1",
    exportStatus: "active",
    lastVerified: "2025-06-01",
    engineering: {
      primaryMaterial: "Composite",
      secondaryMaterials: [],
      weight: { value: 200, unit: "g" },
      dimensions: { l: 30, w: 20, h: 10, unit: "cm" },
      tolerance: "±0.5mm",
      packagingType: "Individual poly-bag + master carton",
      unitsPerCarton: 12,
      cartonWeight: 5,
      manufacturingProcess: ["CNC Cutting", "Hand Assembly", "QC Inspection"],
    },
    tradeIntelligence: {
      hsnCode: "9506.99.90",
      chapter: "CH.95 // SPORTS EQUIPMENT",
      hsnConfidence: 92,
      agentEkayanVersion: "v2.4.1",
      countryRestrictions: [],
      tradeRisks: [{ label: "Seasonal demand fluctuation", severity: "low" }],
      exportValueUsd: 250000,
      targetMarkets: ["USA", "Germany", "UAE", "Australia"],
      griRulesApplied: ["GRI Rule 1", "GRI Rule 6(b)"],
    },
    manufacturing: {
      annualCapacityUnits: 600000,
      monthlyCapacityUnits: 50000,
      leadTimeDays: { standard: 30, rush: 15 },
      capabilities: ["OEM", "ODM", "PrivateLabel"],
      customizationOptions: ["Color", "Size", "Logo", "Packaging"],
      factoryNode: "JALANDHAR NODE 01",
    },
    compliance: {
      certificates: [],
      testingStandards: ["ISO 9001:2015"],
      inspectionReadiness: "immediately",
      lastAuditDate: "2025-04-15",
      factoryVerified: true,
      verifiedBy: "HindTrade AI",
      inspectionTimeline: [
        { event: "Initial Factory Assessment", date: "2024-10-10", status: "completed" },
        { event: "ISO 9001 Audit", date: "2025-04-15", status: "completed" },
        { event: "Annual Re-Certification", date: "2026-04-15", status: "scheduled" },
      ],
    },
    commercial: {
      moq: 200,
      moqUnit: "units",
      samplePolicy: { available: true, cost: "USD 50/unit (refundable at MOQ)", leadDays: 7 },
      paymentTerms: ["30% advance T/T", "70% against B/L"],
      incoterms: ["FOB", "CIF", "DAP"],
      countryOfOrigin: "India",
      priceIndication: { currency: "USD", range: [8, 15], unit: "per unit (FOB)" },
      escrowModel: "50% Advance + Escrow Option",
    },
    logistics: {
      containerUtilization: { type: "40ft", units: 8000, cbm: 28.5, fillRate: 87 },
      freightEstimateUsd: { hamburg: 1850, rotterdam: 1780, losAngeles: 2200, dubai: 950 },
      nearestPort: "Mundra (INMUN1)",
      portCode: "INMUN1",
      transitDays: { hamburg: 22, rotterdam: 20, losAngeles: 28, dubai: 10 },
      hsCode_eu: "9506 99 90",
      packagingNotes: "Shrink-wrapped master cartons, palletized on ISPM-15 certified timber",
    },
    tradePassport: {
      aiGenerated: true,
      passportId: "HT-TP-2025-00001",
      exportReadyScore: 88,
      versionHistory: [
        { version: "v1.0", date: "2025-01-10", changes: "Initial passport generation" },
        { version: "v1.1", date: "2025-03-20", changes: "Updated compliance certs + HSN confidence recalibration" },
      ],
      downloadable: false,
      issueDate: "2025-01-10",
      validityMonths: 12,
    },
    manufacturerCapability: {
      partnerId: "HIMROCK-EXPORTS-001",
      partnerName: "Himrock Exports",
      yearsInOperation: 27,
      machineCount: 85,
      workerCount: 340,
      factoryAreaSqft: 42000,
      verified: true,
      verificationDate: "2025-04-15",
      qualityYield: "98.7%",
      himrockExportsData: true,
      certifications: ["ISO 9001:2015", "BSCI Audit Passed"],
    },
    aiLayer: {
      inventoryAgent: { status: "live", lastSync: "2025-06-26T18:00:00Z" },
      hsnAgent: { confidence: 92, rulesApplied: ["GRI Rule 1", "GRI Rule 6(b)"], flagged: false },
      complianceAgent: { flagged: false, issues: [], score: 96 },
      riskAgent: { overallRisk: "low", signals: ["Verified manufacturer", "Active trade lanes", "No country restrictions"] },
      logisticsAgent: { routeOptimized: true, savings: "~USD 180/container vs spot rate" },
      commercialAgent: { pricingValidated: true, marketRateDeviation: "+2.1% above index (premium quality justified)" },
    },
    images: ["/placeholder-football.png"],
    heroImage: "/matte_black_football.png",
    gallery: ["/matte_black_football.png", "/matte_black_football.png", "/matte_black_football.png"],
    ...overrides,
  };
}

// ── TRADE ASSETS ─────────────────────────────────────────────────────────────────

export const TRADE_ASSETS: TradeAsset[] = [
  createTradeAsset({
    id: "football-sovereign-match",
    slug: "football-sovereign-match",
    exportSku: "HT-SG-FB-002-REV2",
    name: "AURORA MATCH FOOTBALL",
    subtitle: "THERMO-BONDED PU SHELL // FIFA QUALITY PRO",
    productFamily: "Match Footballs",
    industryId: "sports-goods",
    sectorId: "ball-sports",
    revision: "REV-2",
    exportStatus: "active",
    lastVerified: "2025-05-20",
    heroImage: "/matte_black_football.png",
    gallery: ["/matte_black_football.png", "/matte_black_football.png", "/matte_black_football.png"],
  }),

  createTradeAsset({
    id: "cricket-batting-glove-pro",
    slug: "cricket-batting-glove-pro",
    exportSku: "HT-SG-BG-001-REV3",
    name: "ELITE BATTING GLOVE",
    subtitle: "PREMIUM LEATHER // MULTI-LAYER PROTECTION SYSTEM",
    productFamily: "Batting Gloves",
    industryId: "sports-goods",
    sectorId: "protective-equipment",
    revision: "REV-3",
    exportStatus: "active",
    lastVerified: "2025-06-15",
    heroImage: "/matte_black_batting_glove.png",
    gallery: ["/matte_black_batting_glove.png", "/matte_black_batting_glove.png", "/matte_black_batting_glove.png"],
  }),

  createTradeAsset({
    id: "boxing-glove-sovereign",
    slug: "boxing-glove-sovereign",
    exportSku: "HT-SG-BX-003-REV1",
    name: "PRO HEAVYWEIGHT BOXING GLOVE",
    subtitle: "GENUINE COWHIDE // TRIPLE-DENSITY FOAM SYSTEM",
    productFamily: "Boxing Gloves",
    industryId: "sports-goods",
    sectorId: "combat-sports",
    revision: "REV-1",
    exportStatus: "active",
    lastVerified: "2025-06-01",
    heroImage: "/matte_black_boxing_glove.png",
    gallery: ["/matte_black_boxing_glove.png", "/matte_black_boxing_glove.png", "/matte_black_boxing_glove.png"],
  }),

  createTradeAsset({
    id: "golf-bag-sovereign",
    slug: "golf-bag-sovereign",
    exportSku: "HT-SG-GB-004-REV1",
    name: "TOUR PRO GOLF BAG",
    subtitle: "FULL-GRAIN LEATHER // TOUR SPECIFICATION",
    productFamily: "Golf Equipment",
    industryId: "sports-goods",
    sectorId: "golf",
    revision: "REV-1",
    exportStatus: "active",
    lastVerified: "2025-06-10",
    engineering: {
      primaryMaterial: "Full-Grain Italian Leather",
      secondaryMaterials: ["Carbon Fiber Frame", "Brass Hardware"],
      weight: { value: 4.5, unit: "kg" },
      dimensions: { l: 90, w: 35, h: 25, unit: "cm" },
      tolerance: "±5mm",
      packagingType: "Custom Dust Bag + Heavy Duty Box",
      unitsPerCarton: 1,
      cartonWeight: 5.5,
      manufacturingProcess: ["Hand Stitching", "Leather Molding", "Frame Assembly"],
    },
    commercial: {
      moq: 50,
      moqUnit: "units",
      samplePolicy: { available: true, cost: "USD 200", leadDays: 14 },
      paymentTerms: ["50% T/T advance"],
      incoterms: ["FOB Jalandhar"],
      countryOfOrigin: "India",
      priceIndication: { currency: "USD", range: [120, 180], unit: "per unit" },
      escrowModel: "HindTrade Escrow",
    },
    heroImage: "/matte_black_golf_bag.png",
    gallery: ["/matte_black_golf_bag.png", "/matte_black_golf_bag.png", "/matte_black_golf_bag.png"],
  }),
];

// ── BACKWARD COMPAT ALIAS ────────────────────────────────────────────────────────

/** @deprecated Use TRADE_ASSETS */
export const SHOWROOM_PRODUCTS = TRADE_ASSETS;

/** @deprecated Use TradeAsset */
export type ShowroomProduct = TradeAsset;
