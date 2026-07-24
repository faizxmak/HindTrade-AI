import RFQForm from "@/components/rfq/RFQForm";

export default function CreateRFQPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-8 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="border-b border-[#292524] pb-6">
          <p className="text-[#D4CAA3] font-mono text-sm uppercase tracking-widest mb-2">
            HindTrade Command Center
          </p>
          <h1 className="font-serif text-4xl text-[#F9F6EE]">
            Create Request for Quote (RFQ)
          </h1>
          <p className="text-[#A8A29E] font-sans mt-2">
            Initiate a new bidding cycle. Once published, a sovereign URL will be generated for vendor distribution.
          </p>
        </header>

        <main className="bg-[#1C1917] border border-[#292524] p-8 rounded-none">
          <RFQForm />
        </main>
        
      </div>
    </div>
  );
}
