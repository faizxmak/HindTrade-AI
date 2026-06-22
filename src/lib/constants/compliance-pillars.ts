import { FileText, ShieldCheck, Fingerprint, Stamp } from "lucide-react";

export const CORE_PILLARS = [
  {
    type: "IEC",
    title: "Import Export Code",
    subtitle: "DGFT, Ministry of Commerce",
    description: "Mandatory 10-digit statutory identification for conducting international trade from India.",
    icon: FileText,
    tooltip: "Mandatory 10-digit statutory identification authorized and issued by the Directorate General of Foreign Trade (DGFT), Ministry of Commerce. Functions as the foundational ledger reference for global cross-border customs shipping clearance from Indian territory."
  },
  {
    type: "GSTIN",
    title: "GSTIN Registration",
    subtitle: "Department of Revenue",
    description: "Statutory tax identification registry essential for domestic material flow validation.",
    icon: ShieldCheck,
    tooltip: "Sovereign 15-digit national tax administration index verified directly against the Central Department of Revenue ledger. Validates domestic supply-chain flow integrity, fiscal compliance clearance, and official export-ready shipment routing protocols."
  },
  {
    type: "MSME",
    title: "Udyam MSME Registry",
    subtitle: "Ministry of MSME",
    description: "Sovereign enterprise categorization unlocking institutional benefits and credit guarantees.",
    icon: Fingerprint,
    tooltip: "Official industrial enterprise categorization signed and locked under the Ministry of Micro, Small, and Medium Enterprises. Authenticates corporate asset metrics, production line allocations, and validates eligibility for sovereign trade credit guarantees and international export subvention benefits."
  },
  {
    type: "INDIAS_TOP_10_EXPORTER",
    title: "Elite Exporter Index",
    subtitle: "HindTrade Sovereign Board",
    description: "Premium ranking accreditation for top tier global volume distributors and manufacturers.",
    icon: Stamp,
    tooltip: "A premium proprietary algorithmic rating benchmark evaluated by the HindTrade Sovereign Trust Framework. Measures real-time transaction container throughput speed, continuous zero-defect shipping performance records, and absolute compliance index health ratings."
  }
];
