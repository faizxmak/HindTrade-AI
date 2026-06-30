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
    currentStockStatus?: string; // e.g. "Low Stock (High Demand)", "In Stock"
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
    exportReady?: boolean;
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
    basePriceFOB?: number;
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

  // ── Variants & Pricing ────────────────────────────────────────────────────────
  basePrice?: number;
  variantMultiplier?: number;
  availableVariants?: { type: string; material: string; priceModifier: number }[];

  // ── Visual / Media ────────────────────────────────────────────────────────────
  images: string[];
  gallery?: string[];
  heroImage: string;
  blueprintSvg?: string;        // engineering blueprint overlay concept

  // ── Legacy compat (do not use in new components) ──────────────────────────────
  hsnCode?: string;
  incoterm?: string;
  moqMin?: number;
  moqMax?: number;
  sla?: string;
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

export type ShowroomProduct = TradeAsset;
