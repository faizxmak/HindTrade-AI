import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Activity, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LiveBidsPage() {
  // Fetch all bids, join with RFQ title for context
  const { data: bids, error } = await supabase
    .from("bids")
    .select(`
      *,
      rfqs ( title, category )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch Live Bids", error);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-8 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <header className="border-b border-[#292524] pb-6 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
              <p className="text-[#D4CAA3] font-mono text-sm uppercase tracking-widest">
                Global Stream
              </p>
            </div>
            <h1 className="font-serif text-4xl text-[#F9F6EE]">
              Live Bids Monitor
            </h1>
            <p className="text-[#A8A29E] font-sans mt-2">
              Real-time feed of all incoming vendor quotations across the network.
            </p>
          </div>
        </header>

        <main>
          {bids && bids.length > 0 ? (
            <div className="overflow-x-auto border border-[#292524] rounded-none bg-[#0A0A0A]">
              <table className="w-full text-left font-sans text-sm">
                <thead className="bg-[#1C1917] border-b border-[#292524] text-[#D4CAA3] uppercase tracking-widest text-xs">
                  <tr>
                    <th className="p-4 font-medium">Timestamp</th>
                    <th className="p-4 font-medium">Factory Name</th>
                    <th className="p-4 font-medium">Target RFQ</th>
                    <th className="p-4 font-medium">Unit Price</th>
                    <th className="p-4 font-medium">Lead Time</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-right">View RFQ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#292524]">
                  {bids.map((bid) => {
                    const rfqData = Array.isArray(bid.rfqs) ? bid.rfqs[0] : bid.rfqs;
                    const rfqTitle = rfqData ? rfqData.title : 'Unknown RFQ';
                    
                    return (
                      <tr key={bid.id} className="hover:bg-[#1C1917]/50 transition-colors">
                        <td className="p-4 font-mono text-[#A8A29E] text-xs">
                          {new Date(bid.created_at).toLocaleString('en-IN', {
                            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                          })}
                        </td>
                        <td className="p-4 text-[#F9F6EE] font-medium">{bid.factory_name}</td>
                        <td className="p-4 text-[#A8A29E]">{rfqTitle}</td>
                        <td className="p-4 font-mono text-[#F9F6EE]">₹{bid.per_unit_price.toFixed(2)}</td>
                        <td className="p-4 font-mono text-[#F9F6EE]">{bid.lead_time_days} days</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-[10px] uppercase tracking-wider font-mono border rounded-none ${
                            bid.status === 'accepted' ? 'border-[#D4CAA3] text-[#D4CAA3]' :
                            bid.status === 'rejected' ? 'border-[#EF4444] text-[#EF4444]' :
                            'border-[#292524] text-[#A8A29E]'
                          }`}>
                            {bid.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <Link 
                            href={`/admin/rfq/${bid.rfq_id}`}
                            className="inline-flex items-center p-2 border border-[#292524] text-[#D4CAA3] hover:bg-[#D4CAA3] hover:text-[#0A0A0A] transition-colors rounded-none"
                            title="Go to RFQ Aggregator"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center bg-[#1C1917] border border-[#292524] rounded-none">
              <Activity className="w-12 h-12 text-[#292524] mx-auto mb-4" />
              <p className="text-[#A8A29E] font-sans">No live bids currently propagating.</p>
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
}
