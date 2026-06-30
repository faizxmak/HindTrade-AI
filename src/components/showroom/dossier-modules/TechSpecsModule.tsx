import type { ShowroomProduct } from "@/types/trade-asset";
import { DataRow, SectionLabel } from "@/components/ui/DataRow";

export function TechSpecsModule({ product }: { product: ShowroomProduct }) {
  return (
    <div className="p-4">
      <SectionLabel>02 // TECHNICAL SPECIFICATIONS</SectionLabel>
      <DataRow label="PRIMARY MATERIAL" value={product.engineering?.primaryMaterial || "N/A"} />
      <DataRow label="SECONDARY MATERIALS" value={product.engineering?.secondaryMaterials?.join(", ") || "N/A"} />
      <DataRow label="WEIGHT" value={product.engineering?.weight ? `${product.engineering.weight.value} ${product.engineering.weight.unit}`.toUpperCase() : "N/A"} highlight />
      <DataRow label="DIMENSIONS" value={product.engineering?.dimensions ? `${product.engineering.dimensions.l}x${product.engineering.dimensions.w}x${product.engineering.dimensions.h} ${product.engineering.dimensions.unit}`.toUpperCase() : "N/A"} />
      <DataRow label="TOLERANCE" value={product.engineering?.tolerance || "N/A"} />
    </div>
  );
}
