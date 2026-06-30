import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/DataRow";

export function BrandSubmission({
  dragOver,
  setDragOver,
  uploadedFile,
  setUploadedFile,
  onRequestEscrow,
}: {
  dragOver: boolean;
  setDragOver: (val: boolean) => void;
  uploadedFile: string | null;
  setUploadedFile: (val: string | null) => void;
  onRequestEscrow: () => void;
}) {
  return (
    <div className="p-4" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.02)" }}>
      <SectionLabel>04 // BRAND SUBMISSION</SectionLabel>

      <motion.div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files[0];
          if (file) setUploadedFile(file.name);
        }}
        className="flex flex-col items-center justify-center gap-2 p-6 mt-3 cursor-pointer transition-all duration-200"
        style={{
          border: `1.5px dashed ${dragOver ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
          background: dragOver ? "rgba(255,255,255,0.02)" : "transparent",
          borderRadius: 0,
        }}
        animate={{ borderColor: dragOver ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)" }}
      >
        {uploadedFile ? (
          <>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "rgba(74, 222, 128, 0.7)",
              }}
            >
              {uploadedFile}
            </span>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "rgba(74, 222, 128, 0.5)",
              }}
            >
              GENERATING 8K RENDER...
            </span>
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: "rgba(255,255,255,0.18)" }}>
              <path d="M10 13V3M10 3L6 7M10 3L14 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 16H17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              DROP BRAND IDENTITY
            </span>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "9px",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.18)",
                textAlign: "center",
              }}
            >
              .AI / .PNG / .SVG → 8K RENDER & ESCROW QUOTE
            </span>
          </>
        )}
      </motion.div>

      <button
        onClick={onRequestEscrow}
        className="w-full mt-4 flex items-center justify-center transition-colors duration-200"
        style={{
          height: "48px",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: 0,
          background: "transparent",
          fontFamily: "var(--font-space-mono)",
          fontSize: "10px",
          letterSpacing: "0.25em",
          color: "rgba(255,255,255,0.55)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.88)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "transparent";
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.55)";
        }}
      >
        REQUEST ESCROW QUOTE →
      </button>
    </div>
  );
}
