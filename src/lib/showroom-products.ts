// ════════════════════════════════════════════════════════════════════════════════
// FILE: src/lib/showroom-products.ts
// HindTrade AI — Showroom V3 — Trade Asset Data Model
// Mental model: Bloomberg Terminal × Palantir × NATO Procurement
// ════════════════════════════════════════════════════════════════════════════════

// ── CORE TRADE ASSET INTERFACE ───────────────────────────────────────────────
import type { TradeAsset } from "@/types/trade-asset";
export type { ShowroomProduct } from "@/types/trade-asset";

// ── FACTORY FUNCTION (avoid 600-line repetition) ──────────────────────────────

function createTradeAsset(overrides: Partial<TradeAsset> & Pick<TradeAsset, "id" | "slug" | "exportSku" | "name" | "subtitle" | "industryId" | "sectorId" | "productFamily">): TradeAsset {
  return {
    revision: "REV-1",
    exportStatus: "active",
    lastVerified: "30 June 2026",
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
      currentStockStatus: Math.random() > 0.5 ? "Low Stock (High Demand)" : "In Stock",
      leadTimeDays: { standard: 30, rush: 15 },
      capabilities: ["OEM", "ODM", "PrivateLabel"],
      customizationOptions: ["Color", "Size", "Logo", "Packaging"],
      factoryNode: "JALANDHAR NODE 01",
    },
    compliance: {
      certificates: [],
      testingStandards: ["ISO 9001:2015"],
      inspectionReadiness: "immediately",
      lastAuditDate: "2026-04-15",
      factoryVerified: true,
      verifiedBy: "HindTrade AI",
      inspectionTimeline: [
        { event: "Initial Factory Assessment", date: "2025-10-10", status: "completed" },
        { event: "ISO 9001 Audit", date: "2026-04-15", status: "completed" },
        { event: "Annual Re-Certification", date: "2027-04-15", status: "scheduled" },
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
      passportId: "HT-TP-2026-00001",
      exportReadyScore: 88,
      versionHistory: [
        { version: "v1.0", date: "2026-01-10", changes: "Initial passport generation" },
        { version: "v1.1", date: "2026-06-20", changes: "Updated compliance certs + HSN confidence recalibration" },
      ],
      downloadable: false,
      issueDate: "2026-01-10",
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
      verificationDate: "2026-04-15",
      qualityYield: "98.7%",
      himrockExportsData: true,
      certifications: ["ISO 9001:2015", "BSCI Audit Passed"],
    },
    aiLayer: {
      inventoryAgent: { status: "live", lastSync: "2026-06-30T18:00:00Z" },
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
    id: "belco-soccer-ball",
    slug: "belco-soccer-ball",
    exportSku: "BELCO-SOC-TB-001",
    name: "Premium Export-Grade Soccer Ball",
    subtitle: "Customizable // 32 Panel Thermo Bonded Seamless",
    productFamily: "Match Footballs",
    industryId: "sports-goods",
    sectorId: "ball-sports",
    basePrice: 14.50,
    variantMultiplier: 1.0,
    availableVariants: [
      { type: "Hybrid Fusion", material: "Anli Quick Silver 1.00mm PU", priceModifier: -2.00 },
      { type: "Volume Promo", material: "0.15mm TPU Shiny PVC", priceModifier: -6.50 }
    ],
    commercial: {
      moq: 100,
      moqUnit: "units",
      samplePolicy: { available: true, cost: "USD 50", leadDays: 7 },
      paymentTerms: ["30% advance T/T"],
      incoterms: ["FOB"],
      countryOfOrigin: "India",
      priceIndication: { currency: "USD", range: [14.50, 14.50], unit: "per unit (FOB)" },
      escrowModel: "HindTrade Escrow",
      basePriceFOB: 14.50
    } as any,
    engineering: {
      primaryMaterial: "Nanya Pearl White 1.00 mm Dimple Emboss PU",
      secondaryMaterials: ["High rebound FOAM 4.00 mm", "Thread Wounded Rubber Bladder"],
      weight: { value: 430, unit: "g" },
      dimensions: { l: 22, w: 22, h: 22, unit: "cm" },
      tolerance: "±5g",
      packagingType: "Polybag",
      unitsPerCarton: 50,
      cartonWeight: 22,
      manufacturingProcess: ["Thermo Bonded Seamless"],
    },
    manufacturerCapability: {
      partnerId: "BELCO-001",
      partnerName: "BELCO Sports",
      yearsInOperation: 69,
      machineCount: 150,
      workerCount: 500,
      factoryAreaSqft: 100000,
      verified: true,
      verificationDate: "2026-01-01",
      qualityYield: "99.2%",
      himrockExportsData: false,
      certifications: ["ISO 9001:2015", "SEDEX 4 Pillar", "ZED Gold", "FIFA Quality Pro Level"],
    },
    tradeIntelligence: {
      hsnCode: "95066210",
      chapter: "CH.95 // SPORTS EQUIPMENT",
      hsnConfidence: 99,
      agentEkayanVersion: "v2.4.1",
      countryRestrictions: [],
      tradeRisks: [],
      exportValueUsd: 1000000,
      targetMarkets: ["Global"],
      griRulesApplied: [],
    },
    compliance: {
      certificates: [],
      testingStandards: ["FIFA Quality Pro Level"],
      inspectionReadiness: "immediately",
      lastAuditDate: "30 June 2026",
      factoryVerified: true,
      verifiedBy: "HindTrade AI",
      inspectionTimeline: [],
      exportReady: true,
    } as any,
    images: ["/belco-black-8k.png", "/belco-pro-blue.png"], 
    heroImage: "/belco-black-8k.png",
    gallery: ["/belco-black-8k.png", "/belco-pro-blue.png"],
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
    lastVerified: "2026-06-15",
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
    lastVerified: "2026-06-01",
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
    lastVerified: "2026-06-10",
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

