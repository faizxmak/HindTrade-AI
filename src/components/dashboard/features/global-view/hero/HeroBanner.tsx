"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Loader2, ImageIcon } from "lucide-react";
import { useProductStore } from "@/lib/store";
import { uploadFirmBanner, updateFirmBannerUrl } from "@/lib/services/firm.service";

export function HeroBanner({ isEditMode }: { isEditMode: boolean }) {
  const firmId = useProductStore((s) => s.firmDetails.id);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [bannerUrl, setBannerUrl] = useState(
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  );
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !firmId) return;
    setBannerUploading(true);

    try {
      const uploadResult = await uploadFirmBanner(firmId, file);
      if (!uploadResult.ok || !uploadResult.data) throw new Error(uploadResult.error || 'Banner upload failed');

      setBannerUrl(uploadResult.data.publicUrl);
      await updateFirmBannerUrl(firmId, uploadResult.data.publicUrl);
    } catch (err) {
      console.error("[Banner upload]", err);
    } finally {
      setBannerUploading(false);
    }
  };

  return (
    <>
      <Image
        src={bannerUrl}
        alt="Firm Banner"
        fill
        className="object-cover grayscale opacity-35 mix-blend-luminosity transition-all duration-700"
        priority={true}
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/pfwAJ7QPMyy+KiwAAAABJRU5ErkJggg=="
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/50 to-[#0A0A0A]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-transparent" />

      {isEditMode && (
        <button
          onClick={() => bannerInputRef.current?.click()}
          disabled={bannerUploading}
          className="absolute top-6 right-24 z-30 flex items-center gap-2 bg-black/70 border border-[#D4CAA3]/30 hover:border-[#D4CAA3]/70 text-[#D4CAA3] text-[10px] font-mono tracking-widest uppercase px-4 py-2.5 backdrop-blur-md transition-all"
        >
          {bannerUploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <ImageIcon className="w-3.5 h-3.5" /> Change Banner
            </>
          )}
        </button>
      )}
      <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={handleBannerUpload} />
    </>
  );
}
