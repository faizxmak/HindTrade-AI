"use client";

import React, { useState, useRef } from "react";
import { UploadCloud } from "lucide-react";

const INDUSTRIES = ["Sports Equipment", "Technical Textiles", "Woodcraft", "Light Engineering"];
const MOQS = ["Sample (<50)", "Mid-Tier (500+)", "Container Load"];

export function RfqTerminal() {
  const [formData, setFormData] = useState({
    companyName: "",
    workEmail: "",
  });
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");
  const [selectedMoq, setSelectedMoq] = useState<string>("");
  const [fileName, setFileName] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: AWS S3 / Resend backend hook for file attachment processing goes here.
    // e.g., await uploadToS3(file); await sendEmailWithAttachment(url);

    const subject = encodeURIComponent("New RFQ Submission from HindTrade AI");
    const body = encodeURIComponent(`
Company: ${formData.companyName}
Email: ${formData.workEmail}
Industry: ${selectedIndustry || "Not Selected"}
Target Volume: ${selectedMoq || "Not Selected"}
File Attached: ${fileName ? "Yes (" + fileName + ")" : "No"}
    `);
    window.location.href = `mailto:founder@hindtradeai.in?subject=${subject}&body=${body}`;
  };

  return (
    <div id="rfq-terminal" className="w-full py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Column (The Hook) */}
        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light tracking-tight leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] mb-6">
            Initiate sourcing request
          </h2>
          <p className="font-sans text-lg text-zinc-400 font-light leading-relaxed max-w-lg">
            Bypass traditional sourcing. Submit your exact specifications and let our AI engine match you with physically verified Indian manufacturing nodes.
          </p>
        </div>

        {/* Right Column (The Glassmorphism Form) */}
        <div className="bg-[#0a0a0a] border border-zinc-800/80 p-8 md:p-10 rounded-2xl relative shadow-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col space-y-8">
            
            {/* Minimal Text Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleTextChange}
                placeholder="Company Name"
                className="w-full bg-transparent border-b border-zinc-800 pb-2 text-white focus:border-white outline-none transition-colors placeholder:text-zinc-600 font-sans text-sm"
              />
              <input
                type="email"
                name="workEmail"
                required
                value={formData.workEmail}
                onChange={handleTextChange}
                placeholder="Work Email"
                className="w-full bg-transparent border-b border-zinc-800 pb-2 text-white focus:border-white outline-none transition-colors placeholder:text-zinc-600 font-sans text-sm"
              />
            </div>

            {/* Selector: Industry */}
            <div className="space-y-3">
              <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                [ SELECT SECTOR ]
              </label>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => setSelectedIndustry(ind)}
                    className={`px-4 py-2 rounded-full border text-xs font-mono transition-all whitespace-nowrap ${
                      selectedIndustry === ind
                        ? "bg-[#D4CAA3] text-black border-[#D4CAA3]"
                        : "bg-transparent border-zinc-800 text-zinc-400 hover:border-zinc-500 hover:text-[#D4CAA3]"
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector: MOQ */}
            <div className="space-y-3">
              <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                [ TARGET VOLUME ]
              </label>
              <div className="flex flex-wrap gap-2">
                {MOQS.map((moq) => (
                  <button
                    key={moq}
                    type="button"
                    onClick={() => setSelectedMoq(moq)}
                    className={`px-4 py-2 rounded-full border text-xs font-mono transition-all whitespace-nowrap ${
                      selectedMoq === moq
                        ? "bg-[#D4CAA3] text-black border-[#D4CAA3]"
                        : "bg-transparent border-zinc-800 text-zinc-400 hover:border-zinc-500 hover:text-[#D4CAA3]"
                    }`}
                  >
                    {moq}
                  </button>
                ))}
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div className="pt-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                className="hidden" 
                accept=".pdf,.zip,.doc,.docx"
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="w-full h-40 flex flex-col items-center justify-center border border-dashed border-zinc-700 bg-[#111111] hover:bg-zinc-900 hover:border-[#D4CAA3]/50 transition-colors rounded-xl cursor-pointer group"
              >
                {fileName ? (
                  <div className="flex flex-col items-center">
                    <UploadCloud className="w-6 h-6 text-[#D4CAA3] mb-3" />
                    <span className="text-sm text-white font-sans">{fileName}</span>
                    <span className="text-[10px] font-mono tracking-widest text-[#D4CAA3]/80 mt-2 uppercase">Ready for transmission</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <UploadCloud className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors mb-3" />
                    <span className="text-sm text-zinc-400 font-sans">Drop Tech Pack or Spec Sheet (PDF, ZIP)</span>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-600 mt-2">MAXIMUM FILE SIZE: 50MB</span>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full bg-[#D4CAA3] text-[#0A0A0A] hover:bg-[#c5b992] font-bold tracking-[0.15em] font-sans text-[11px] uppercase rounded-none h-12 transition-all hover:scale-[1.02] min-h-[44px] flex items-center justify-center gap-2 mt-6"
            >
              SUBMIT RFQ TO NETWORK
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
