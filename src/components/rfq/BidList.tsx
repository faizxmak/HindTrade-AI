"use client";

import { useState } from "react";
import { Loader2, Check, X, Clock, Trophy } from "lucide-react";

type Bid = {
  id: string;
  rfq_id: string;
  created_at: string;
  per_unit_price: number;
  lead_time_days: number;
  factory_name: string;
  whatsapp_number: string;
  status: 'pending' | 'shortlisted' | 'accepted' | 'rejected';
};

export default function BidList({ initialBids }: { initialBids: Bid[] }) {
  // Sort bids by price (lowest first) automatically
  const [bids, setBids] = useState<Bid[]>(
    [...initialBids].sort((a, b) => a.per_unit_price - b.per_unit_price)
  );
  
  const [updating, setUpdating] = useState<string | null>(null);

  const handleUpdateStatus = async (bidId: string, newStatus: string) => {
    setUpdating(bidId);
    try {
      const res = await fetch(`/api/bid/${bidId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update");

      const updatedBid = await res.json();
      setBids((prev) => 
        prev.map((b) => (b.id === bidId ? updatedBid : b))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to update bid status");
    } finally {
      setUpdating(null);
    }
  };

  if (bids.length === 0) {
    return (
      <div className="p-12 text-center bg-[#1C1917] border border-[#292524] rounded-none">
        <Clock className="w-12 h-12 text-[#292524] mx-auto mb-4" />
        <p className="text-[#A8A29E] font-sans">No bids received yet.</p>
        <p className="text-sm text-[#292524] mt-2 font-mono">Waiting for vendor submissions...</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-[#292524] rounded-none bg-[#0A0A0A]">
      <table className="w-full text-left font-sans text-sm">
        <thead className="bg-[#1C1917] border-b border-[#292524] text-[#D4CAA3] uppercase tracking-widest text-xs">
          <tr>
            <th className="p-4 font-medium">Rank</th>
            <th className="p-4 font-medium">Factory Name</th>
            <th className="p-4 font-medium">Unit Price</th>
            <th className="p-4 font-medium">Lead Time</th>
            <th className="p-4 font-medium">Contact</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#292524]">
          {bids.map((bid, index) => (
            <tr 
              key={bid.id} 
              className={`hover:bg-[#1C1917]/50 transition-colors ${
                bid.status === 'accepted' ? 'bg-[#D4CAA3]/5' : ''
              }`}
            >
              <td className="p-4 font-mono text-[#A8A29E]">
                {index === 0 ? <Trophy className="w-4 h-4 text-[#D4CAA3]" /> : `#${index + 1}`}
              </td>
              <td className="p-4 text-[#F9F6EE]">{bid.factory_name}</td>
              <td className="p-4 font-mono text-[#F9F6EE]">₹{bid.per_unit_price.toFixed(2)}</td>
              <td className="p-4 font-mono text-[#F9F6EE]">{bid.lead_time_days} days</td>
              <td className="p-4 font-mono text-[#A8A29E]">{bid.whatsapp_number}</td>
              <td className="p-4">
                <span className={`px-2 py-1 text-xs uppercase tracking-wider font-mono border rounded-none ${
                  bid.status === 'accepted' ? 'border-[#D4CAA3] text-[#D4CAA3]' :
                  bid.status === 'rejected' ? 'border-[#EF4444] text-[#EF4444]' :
                  bid.status === 'shortlisted' ? 'border-cyan-400 text-cyan-400' :
                  'border-[#292524] text-[#A8A29E]'
                }`}>
                  {bid.status}
                </span>
              </td>
              <td className="p-4 text-right space-x-2">
                {updating === bid.id ? (
                  <Loader2 className="w-4 h-4 animate-spin inline-block text-[#A8A29E]" />
                ) : (
                  <>
                    {bid.status !== 'accepted' && (
                      <button 
                        onClick={() => handleUpdateStatus(bid.id, 'accepted')}
                        className="p-2 border border-[#292524] text-[#D4CAA3] hover:bg-[#D4CAA3] hover:text-[#0A0A0A] transition-colors rounded-none"
                        title="Accept Bid"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    {bid.status !== 'rejected' && (
                      <button 
                        onClick={() => handleUpdateStatus(bid.id, 'rejected')}
                        className="p-2 border border-[#292524] text-[#EF4444] hover:bg-[#EF4444] hover:text-[#F9F6EE] transition-colors rounded-none"
                        title="Reject Bid"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
