import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import BidList from "@/components/rfq/BidList";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminRFQDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch RFQ
  const { data: rfq, error: rfqError } = await supabase
    .from("rfqs")
    .select("*")
    .eq("id", id)
    .single();

  if (rfqError || !rfq) {
    notFound();
  }

  // Fetch Bids
  const { data: bids, error: bidsError } = await supabase
    .from("bids")
    .select("*")
    .eq("rfq_id", id);

  if (bidsError) {
    console.error("Failed to fetch bids", bidsError);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <Link 
          href="/admin/rfq/create" 
          className="inline-flex items-center text-[#A8A29E] hover:text-[#F9F6EE] font-sans text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Link>

        <header className="border-b border-[#292524] pb-6 flex justify-between items-end">
          <div>
            <p className="text-[#D4CAA3] font-mono text-sm uppercase tracking-widest mb-2">
              RFQ Aggregation View
            </p>
            <h1 className="font-serif text-4xl text-[#F9F6EE]">
              {rfq.title}
            </h1>
            <div className="flex gap-6 mt-4 text-sm font-sans text-[#A8A29E]">
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#292524]">Target Date</span>
                <span className="text-[#F9F6EE] font-mono">{rfq.target_date || 'N/A'}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#292524]">Quantity</span>
                <span className="text-[#F9F6EE] font-mono">{rfq.quantity} units</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#292524]">Status</span>
                <span className="text-[#D4CAA3] uppercase">{rfq.status}</span>
              </div>
            </div>
          </div>
          
          <a
            href={`/rfq/${rfq.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-[#D4CAA3] text-[#D4CAA3] px-4 py-2 font-mono text-xs hover:bg-[#D4CAA3]/10 transition-colors rounded-none"
          >
            Public Vendor Link <ExternalLink className="w-3 h-3" />
          </a>
        </header>

        <main>
          <h2 className="font-serif text-2xl text-[#F9F6EE] mb-6">Received Bids</h2>
          <BidList initialBids={bids || []} />
        </main>
        
      </div>
    </div>
  );
}
