"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, UploadCloud } from "lucide-react";

export default function RFQForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    quantity: "",
    target_date: "",
    notes: "",
  });
  
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let tech_pack_url = "";

      // Handle File Upload if exists
      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from("rfq_assets")
          .upload(fileName, file);
          
        if (uploadError) throw new Error("Failed to upload Tech Pack: " + uploadError.message);
        
        const { data: publicUrlData } = supabase.storage
          .from("rfq_assets")
          .getPublicUrl(fileName);
          
        tech_pack_url = publicUrlData.publicUrl;
      }

      // Submit RFQ via API
      const payload = {
        ...formData,
        quantity: Number(formData.quantity),
        tech_pack_url: tech_pack_url || undefined,
      };

      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to create RFQ");
      }

      const { id } = await response.json();
      router.push(`/admin/rfq/${id}`);
      
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-[#EF4444]/10 border border-[#EF4444] text-[#EF4444] p-4 rounded-none font-sans text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
              RFQ Title
            </label>
            <input
              type="text"
              name="title"
              required
              className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-sans p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
              placeholder="e.g., 42 Elite Jerseys - Fall Collection"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
                Category
              </label>
              <input
                type="text"
                name="category"
                required
                className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-sans p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
                placeholder="Apparel"
                value={formData.category}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
                Quantity
              </label>
              <input
                type="number"
                name="quantity"
                required
                min="1"
                className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-mono p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
                placeholder="42"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
              Target Date
            </label>
            <input
              type="date"
              name="target_date"
              className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-mono p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
              value={formData.target_date}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
              Instructions (Optional)
            </label>
            <textarea
              name="notes"
              rows={4}
              className="w-full bg-transparent border border-[#292524] text-[#F9F6EE] font-sans p-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4CAA3] focus:border-[#D4CAA3] transition-colors"
              placeholder="Provide any specific manufacturing instructions here..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A8A29E] mb-1 font-sans uppercase tracking-wider">
            Tech Pack / Reference Image
          </label>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-[#292524] hover:border-[#A8A29E] transition-colors rounded-none p-10 flex flex-col items-center justify-center min-h-[300px] text-center bg-[#1C1917]/50 relative"
          >
            <input
              type="file"
              id="tech-pack-upload"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept="image/*,application/pdf"
            />
            <UploadCloud className="w-10 h-10 text-[#A8A29E] mb-4" />
            {file ? (
              <div>
                <p className="text-[#D4CAA3] font-mono font-medium">{file.name}</p>
                <p className="text-xs text-[#A8A29E] mt-2">Click or drag to replace</p>
              </div>
            ) : (
              <div>
                <p className="text-[#F9F6EE] font-sans">Drag & drop your file here</p>
                <p className="text-[#A8A29E] text-sm mt-1">Supports PDF, PNG, JPG</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#292524] flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#D4CAA3] text-[#0A0A0A] font-bold font-sans px-8 py-3 text-sm tracking-widest uppercase flex items-center gap-2 rounded-none hover:bg-[#D4CAA3]/90 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
            </>
          ) : (
            "Publish RFQ"
          )}
        </button>
      </div>
    </form>
  );
}
