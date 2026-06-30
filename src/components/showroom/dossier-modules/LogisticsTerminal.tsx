import type { ShowroomProduct } from "@/types/trade-asset";
import { DataRow, SectionLabel } from "@/components/ui/DataRow";
import { MoqSlider } from "@/components/ui/MoqSlider";

export function LogisticsTerminal({ 
  product, 
  moqValue, 
  setMoqValue 
}: { 
  product: ShowroomProduct;
  moqValue: number;
  setMoqValue: (val: number) => void;
}) {
  return (
    <div className="p-4" style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.02)" }}>
      <SectionLabel>03 // LOGISTICS & ESCROW</SectionLabel>
      <DataRow
        label="FACTORY NODE"
        value={product.manufacturing?.factoryNode || "N/A"}
        highlight
      />
      <DataRow
        label="FACTORY SLA"
        value={product.manufacturing?.leadTimeDays?.standard ? `${product.manufacturing.leadTimeDays.standard} DAYS DROP-SHIP` : "N/A"}
      />
      <DataRow label="ESCROW MODEL" value={product.commercial?.escrowModel || "N/A"} />
      <DataRow label="INCOTERMS" value={product.commercial?.incoterms?.[0] || "N/A"} />

      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            ORDER QUANTITY
          </span>
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "13px",
              letterSpacing: "0.1em",
              color: "rgba(255,255,255,0.88)",
            }}
          >
            {moqValue.toLocaleString()} UNITS
          </span>
        </div>
        <MoqSlider
          min={product.commercial?.moq || 100}
          max={(product.commercial?.moq || 100) * 10}
          value={moqValue}
          onChange={setMoqValue}
        />
      </div>
    </div>
  );
}
