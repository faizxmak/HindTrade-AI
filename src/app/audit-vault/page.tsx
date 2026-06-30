import React from "react";
import { StatutoryClassificationClient } from "@/components/audit-vault/StatutoryClassificationClient";

export default async function AuditVaultPage() {
  // Any initial server-side data fetching for the vault would go here
  // (e.g., fetching user's previous audits from Supabase to pass down as initialData props)

  return (
    <div className="min-h-screen bg-[#000000] text-[#F9F6EE] font-sans selection:bg-[#D4CAA3] selection:text-[#000000] antialiased flex flex-col items-center py-10 px-4 md:px-12 relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-[#D4CAA3]/5 blur-[120px] pointer-events-none rounded-full"></div>
      
      {/* Render the interactive Client Component */}
      <StatutoryClassificationClient />
    </div>
  );
}
