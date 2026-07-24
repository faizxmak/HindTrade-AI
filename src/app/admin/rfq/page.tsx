import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { ArrowRight, Box } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OngoingRFQsPage() {
  const { data: rfqs, error } = await supabase
    .from("rfqs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch RFQs", error);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="border-b border-[#292524] pb-6">
          <p className="text-[#D4CAA3] font-mono text-sm uppercase tracking-widest mb-2">
            History A-Z
          </p>
          <h1 className="font-serif text-4xl text-[#F9F6EE]">
            Ongoing RFQs
          </h1>
          <p className="text-[#A8A29E] font-sans mt-2">
            A complete ledger of all procurement requests initiated on the platform.
          </p>
        </header>

        <main>
          {rfqs && rfqs.length > 0 ? (
            <div className="overflow-x-auto border border-[#292524] rounded-none bg-[#0A0A0A]">
              <table className="w-full text-left font-sans text-sm">
                <thead className="bg-[#1C1917] border-b border-[#292524] text-[#D4CAA3] uppercase tracking-widest text-xs">
                  <tr>
                    <th className="p-4 font-medium">Title</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Quantity</th>
                    <th className="p-4 font-medium">Target Date</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-right">View Bids</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#292524]">
                  {rfqs.map((rfq) => (
                    <tr key={rfq.id} className="hover:bg-[#1C1917]/50 transition-colors">
                      <td className="p-4 text-[#F9F6EE] font-medium">{rfq.title}</td>
                      <td className="p-4 text-[#A8A29E] capitalize">{rfq.category}</td>
                      <td className="p-4 font-mono text-[#F9F6EE]">{rfq.quantity}</td>
                      <td className="p-4 font-mono text-[#A8A29E]">{rfq.target_date || 'N/A'}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs uppercase tracking-wider font-mono border rounded-none ${
                          rfq.status === 'open' ? 'border-[#D4CAA3] text-[#D4CAA3]' : 'border-[#292524] text-[#A8A29E]'
                        }`}>
                          {rfq.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Link 
                          href={`/admin/rfq/${rfq.id}`}
                          className="inline-flex items-center p-2 border border-[#292524] text-[#D4CAA3] hover:bg-[#D4CAA3] hover:text-[#0A0A0A] transition-colors rounded-none"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center bg-[#1C1917] border border-[#292524] rounded-none">
              <Box className="w-12 h-12 text-[#292524] mx-auto mb-4" />
              <p className="text-[#A8A29E] font-sans">No RFQs found in the ledger.</p>
              <Link 
                href="/admin/rfq/create"
                className="inline-block mt-4 text-[#D4CAA3] font-mono text-xs uppercase tracking-widest hover:underline"
              >
                Create your first RFQ
              </Link>
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
}
