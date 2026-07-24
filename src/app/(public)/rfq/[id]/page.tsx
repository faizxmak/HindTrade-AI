import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import BidForm from "@/components/rfq/BidForm";
import Image from "next/image";

// Make the route dynamic so it renders on the server per request
export const dynamic = "force-dynamic";

export default async function VendorPortalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch RFQ details (Server Side)
  const { data: rfq, error } = await supabase
    .from("rfqs")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !rfq) {
    notFound();
  }

  // If RFQ is closed, do not allow bids
  if (rfq.status === "closed") {
    return (
      <div className="min-h-screen bg-[#0A0A0A] p-6 flex flex-col items-center justify-center text-center">
        <h1 className="font-serif text-3xl text-[#F9F6EE] mb-2">Bidding Closed</h1>
        <p className="font-sans text-[#A8A29E]">This Request for Quote is no longer accepting submissions.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] selection:bg-[#D4CAA3] selection:text-[#0A0A0A]">
      <div className="max-w-md mx-auto relative min-h-screen">
        
        {/* Header */}
        <header className="p-6 border-b border-[#292524] bg-[#0A0A0A]/80 backdrop-blur-md sticky top-0 z-10">
          <p className="text-[#D4CAA3] font-mono text-xs uppercase tracking-widest mb-2">
            HindTrade Sovereign Network
          </p>
          <h1 className="font-serif text-3xl text-[#F9F6EE] leading-tight">
            {rfq.title}
          </h1>
          <div className="flex gap-4 mt-3 text-sm font-sans text-[#A8A29E]">
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#D4CAA3]/70">Quantity</span>
              <span className="text-[#F9F6EE]">{rfq.quantity} units</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#D4CAA3]/70">Category</span>
              <span className="text-[#F9F6EE] capitalize">{rfq.category}</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 space-y-8">
          
          {/* Tech Pack / Image Area */}
          {rfq.tech_pack_url && (
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-[#F9F6EE]">Reference Materials</h2>
              <div className="border border-[#292524] rounded-none overflow-hidden bg-[#1C1917] relative flex items-center justify-center min-h-[200px]">
                {rfq.tech_pack_url.endsWith(".pdf") ? (
                  <div className="p-8 text-center flex flex-col items-center justify-center w-full">
                    <p className="font-sans text-[#F9F6EE] mb-3">Tech Pack PDF Attached</p>
                    <a 
                      href={rfq.tech_pack_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-[#D4CAA3] text-[#D4CAA3] font-mono text-sm hover:bg-[#D4CAA3]/10 transition-colors rounded-none block"
                    >
                      VIEW TECH PACK
                    </a>
                  </div>
                ) : (
                  <Image 
                    src={rfq.tech_pack_url} 
                    alt="Tech Pack / Product Image"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                )}
              </div>
            </section>
          )}

          {/* Notes */}
          {rfq.notes && (
            <section className="p-4 bg-[#1C1917] border border-[#292524] rounded-none">
              <h2 className="font-sans text-xs uppercase tracking-widest text-[#D4CAA3] mb-2">Instructions</h2>
              <p className="font-sans text-[#F9F6EE] text-sm leading-relaxed whitespace-pre-wrap">
                {rfq.notes}
              </p>
            </section>
          )}

          {/* Form Area */}
          <section>
            <h2 className="font-serif text-2xl text-[#F9F6EE] mb-4">Submit Quotation</h2>
            <BidForm rfqId={rfq.id} />
          </section>

        </div>
      </div>
    </main>
  );
}
