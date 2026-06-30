import type { ShowroomProduct } from "@/types/trade-asset";
import { DataRow, SectionLabel } from "@/components/ui/DataRow";
import { useExportPDF } from "@/hooks/useExportPDF";
import { Download, Loader2 } from "lucide-react";

export function ComplianceMatrix({ product }: { product: ShowroomProduct }) {
  const { generateAndDownloadPDF, isGenerating } = useExportPDF();

  return (
    <div className="p-4" style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.02)" }}>
      <SectionLabel>01 // COMPLIANCE & CLASSIFICATION</SectionLabel>
      <DataRow label="HSN CODE" value={product.tradeIntelligence?.hsnCode || "N/A"} highlight />
      <DataRow label="CHAPTER" value={product.tradeIntelligence?.chapter || "N/A"} />
      <DataRow
        label="GLOBAL IMPORT DUTY"
        value={product.tradeIntelligence?.countryRestrictions?.[0]?.type === "duty" ? "DUTY APPLIES" : "0% (DEFAULT)"}
      />
      <DataRow label="CERTIFICATION" value={product.compliance?.certificates?.[0]?.name || "N/A"} />
      <DataRow label="STATUS" value="VERIFIED ✓" green />

      <button
        onClick={() => generateAndDownloadPDF(product)}
        disabled={isGenerating}
        className={`w-full mt-4 flex items-center justify-center gap-2 transition-colors duration-200 ${
          isGenerating ? 'opacity-70 cursor-not-allowed' : ''
        }`}
        style={{
          height: "48px",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: 0,
          background: "rgba(255,255,255,0.02)",
          fontFamily: "var(--font-space-mono)",
          fontSize: "10px",
          letterSpacing: "0.25em",
          color: "rgba(255,255,255,0.7)",
        }}
        onMouseEnter={(e) => {
          if (!isGenerating) {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.95)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isGenerating) {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.02)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)";
          }
        }}
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-3 h-3 animate-spin" />
            GENERATING ENCRYPTED DOSSIER...
          </>
        ) : (
          <>
            <Download className="w-3 h-3" />
            DOWNLOAD TRADE PASSPORT
          </>
        )}
      </button>
    </div>
  );
}
