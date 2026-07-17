// ════════════════════════════════════════════════════════════════════════════════
// FILE: src/lib/industries.ts
// HindTrade AI — Showroom V3 — Industry & Sector Taxonomy
// ════════════════════════════════════════════════════════════════════════════════

export interface Industry {
  id: string;
  label: string;
  tagline: string;
  icon: string;                // emoji or icon key
  sectorIds: string[];
  exportValueBnUsd: number;    // India's annual export value for this industry
  activeAssets: number;
}

export interface Sector {
  id: string;
  industryId: string;
  label: string;
  description: string;
  assetCount: number;
  hsnChapters: string[];       // relevant HS chapters
}

export const INDUSTRIES: Industry[] = [
  {
    id: "sports-goods",
    label: "Sports Goods",
    tagline: "Jalandhar & Meerut Manufacturing Cluster — Global Export Leader",
    icon: "⬡",
    sectorIds: ["ball-sports", "cricket-equipment", "protective-equipment", "outdoor-equipment", "racket-sports"],
    exportValueBnUsd: 0.82,
    activeAssets: 7,
  },
  {
    id: "wood-handcraft",
    label: "Wood Handcraft & Home Decor",
    tagline: "Jodhpur, Saharanpur & Kartarpur Manufacturing Cluster — Global Export Leader",
    icon: "◫",
    sectorIds: ["carved-furniture", "wooden-artifacts", "luxury-decor"],
    exportValueBnUsd: 1.2,
    activeAssets: 0, 
  },
  {
    id: "light-engineering",
    label: "Light Engineering",
    tagline: "Forged Components — ISO-grade Manufacturing Infrastructure",
    icon: "◈",
    sectorIds: ["forged-components", "castings", "machined-parts", "industrial-fasteners"],
    exportValueBnUsd: 4.2,
    activeAssets: 0, // Coming soon
  },
  {
    id: "textiles-apparel",
    label: "Textiles & Apparel",
    tagline: "Ludhiana Knitwear Cluster — Integrated Fiber-to-Fashion",
    icon: "◧",
    sectorIds: ["knitwear", "woven-apparel", "sportswear", "workwear"],
    exportValueBnUsd: 15.4,
    activeAssets: 0, // Coming soon
  },
  {
    id: "leather-goods",
    label: "Leather Goods",
    tagline: "Agra & Kanpur Leather District — Heritage Craft + Industrial Scale",
    icon: "◉",
    sectorIds: ["footwear", "leather-accessories", "industrial-leather"],
    exportValueBnUsd: 5.1,
    activeAssets: 0, // Coming soon
  },
];

export const SECTORS: Sector[] = [
  // Sports Goods
  {
    id: "ball-sports",
    industryId: "sports-goods",
    label: "Ball Sports Equipment",
    description: "FIFA-grade match footballs, thermo-bonded seamless construction, global procurement ready",
    assetCount: 2,
    hsnChapters: ["95.06"],
  },
  {
    id: "cricket-equipment",
    industryId: "sports-goods",
    label: "Cricket Equipment",
    description: "MCC-compliant English Willow bats, match leather balls, professional batting gloves — Jalandhar cluster",
    assetCount: 5,
    hsnChapters: ["95.06", "42.03"],
  },
  {
    id: "protective-equipment",
    industryId: "sports-goods",
    label: "Protective Equipment",
    description: "CE EN 13594 certified batting gloves, guards, and protective systems for elite sport",
    assetCount: 0,
    hsnChapters: ["95.06", "42.03"],
  },
  {
    id: "outdoor-equipment",
    industryId: "sports-goods",
    label: "Outdoor & Adventure",
    description: "Trekking, camping, and adventure sports hardware",
    assetCount: 0,
    hsnChapters: ["95.06", "63.06"],
  },
  {
    id: "racket-sports",
    industryId: "sports-goods",
    label: "Racket Sports",
    description: "BWF, ITF-approved shuttlecocks, rackets, and accessories",
    assetCount: 0,
    hsnChapters: ["95.06"],
  },
  // Light Engineering
  {
    id: "forged-components",
    industryId: "light-engineering",
    label: "Forged Components",
    description: "Drop-forged and impression-forged precision components",
    assetCount: 0,
    hsnChapters: ["73.20", "84.83"],
  },
  {
    id: "castings",
    industryId: "light-engineering",
    label: "Investment Castings",
    description: "Lost-wax and sand castings for industrial applications",
    assetCount: 0,
    hsnChapters: ["73.25", "73.26"],
  },
  {
    id: "machined-parts",
    industryId: "light-engineering",
    label: "CNC Machined Parts",
    description: "High-precision CNC turned and milled components",
    assetCount: 0,
    hsnChapters: ["84.82", "84.84"],
  },
  {
    id: "industrial-fasteners",
    industryId: "light-engineering",
    label: "Industrial Fasteners",
    description: "DIN/ISO-grade bolts, nuts, and fastener systems",
    assetCount: 0,
    hsnChapters: ["73.18"],
  },
  // Textiles
  {
    id: "knitwear",
    industryId: "textiles-apparel",
    label: "Knitwear",
    description: "Machine-knit and hand-knit garments, Ludhiana cluster",
    assetCount: 0,
    hsnChapters: ["61.01", "61.09", "61.10"],
  },
  {
    id: "sportswear",
    industryId: "textiles-apparel",
    label: "Performance Sportswear",
    description: "OEKO-TEX certified performance and activewear",
    assetCount: 0,
    hsnChapters: ["61.12", "62.11"],
  },
  // Leather
  {
    id: "footwear",
    industryId: "leather-goods",
    label: "Leather Footwear",
    description: "Full-grain and corrected-grain footwear for global markets",
    assetCount: 0,
    hsnChapters: ["64.03", "64.04"],
  },
  // Wood Handcraft
  {
    id: "carved-furniture",
    industryId: "wood-handcraft",
    label: "Carved Wooden Furniture",
    description: "Intricately carved heritage furniture for premium decor",
    assetCount: 0,
    hsnChapters: ["94.03"],
  },
  {
    id: "wooden-artifacts",
    industryId: "wood-handcraft",
    label: "Wooden Artifacts",
    description: "Premium handcrafted wooden decorative artifacts",
    assetCount: 0,
    hsnChapters: ["44.20"],
  },
  {
    id: "luxury-decor",
    industryId: "wood-handcraft",
    label: "Luxury Home Decor",
    description: "High-end wooden home accessories and decor systems",
    assetCount: 0,
    hsnChapters: ["44.20", "94.03"],
  },
];

// ── LOOKUP HELPERS ────────────────────────────────────────────────────────────────

export function getIndustryById(id: string): Industry | undefined {
  return INDUSTRIES.find(i => i.id === id);
}

export function getSectorById(id: string): Sector | undefined {
  return SECTORS.find(s => s.id === id);
}

export function getSectorsByIndustry(industryId: string): Sector[] {
  return SECTORS.filter(s => s.industryId === industryId);
}
