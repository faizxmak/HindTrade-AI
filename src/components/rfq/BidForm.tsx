"use client";

import { useState } from "react";
import { z } from "zod";
import { submitBidSchema } from "@/lib/schemas/rfq";
import { Loader2, CheckCircle2 } from "lucide-react";

type BidFormProps = {
  rfqId: string;
};

export default function BidForm({ rfqId }: BidFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    per_unit_price: "",
    lead_time_days: "",
    factory_name: "",
    whatsapp_number: "",
    honeypot: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate with Zod
      const payload = {
        ...formData,
        per_unit_price: Number(formData.per_unit_price),
        lead_time_days: Number(formData.lead_time_days),
      };

      submitBidSchema.parse(payload);

      const response = await fetch(`/api/rfq/${rfqId}/bid`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit bid");
      }

      setSuccess(true);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const zodErr = err as any;
        setError(zodErr.errors?.[0]?.message || zodErr.issues?.[0]?.message || "Validation failed");
      } else {
        setError(err.message || "An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-[#1C1917] border border-[#292524] rounded-none">
        <CheckCircle2 className="w-16 h-16 text-[#D4CAA3] mb-4 trust-glow" />
        <h3 className="text-2xl font-serif text-[#F9F6EE] mb-2">Bid Submitted Successfully</h3>
        <p className="text-[#A8A29E] font-sans">
          We have received your quotation and will contact you via WhatsApp if your bid is shortlisted.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 pb-24">
      {error && (
        <div className="bg-[#EF4444]/10 border border-[#EF4444] text-[#EF4444] p-4 rounded-none font-sans text-sm">
          {error}
        </div>
      )}

      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        name="honeypot"
        className="hidden"
        value={formData.honeypot}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans">
            Per Unit Price (INR)
          </label>
          <input
            type="number"
            name="per_unit_price"
            required
            min="1"
            step="0.01"
            className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-mono text-lg p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
            placeholder="0.00"
            value={formData.per_unit_price}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans">
            Lead Time (Days)
          </label>
          <input
            type="number"
            name="lead_time_days"
            required
            min="1"
            className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-mono text-lg p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
            placeholder="e.g., 14"
            value={formData.lead_time_days}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans">
            Factory Name
          </label>
          <input
            type="text"
            name="factory_name"
            required
            className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-sans text-lg p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
            placeholder="Your Manufacturing Unit"
            value={formData.factory_name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans">
            WhatsApp Number
          </label>
          <input
            type="tel"
            name="whatsapp_number"
            required
            className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-mono text-lg p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
            placeholder="10-digit mobile number"
            value={formData.whatsapp_number}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none z-10" />
      
      <button
        type="submit"
        disabled={loading}
        className="fixed bottom-0 left-0 w-full bg-[#D4CAA3] text-[#0A0A0A] font-bold font-sans p-5 text-lg flex items-center justify-center gap-2 rounded-none hover:bg-[#D4CAA3]/90 active:bg-[#c3ba95] transition-colors z-20 glow-pulse disabled:opacity-70 disabled:animate-none"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
          </>
        ) : (
          "SUBMIT SECURE BID"
        )}
      </button>
    </form>
  );
}
