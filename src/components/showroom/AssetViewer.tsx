"use client";
import React, { useState, useRef } from "react";
import { Lock } from "lucide-react";
import Image from "next/image";

interface Props {
  productImages: string[];
}

export function AssetViewer({ productImages }: Props) {
  const [activeImage, setActiveImage] = useState(productImages[0]);
  const [zoomStyle, setZoomStyle] = useState({ display: "none", backgroundPosition: "0% 0%" });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none", backgroundPosition: "0% 0%" });
  };

  return (
    <div className="w-full h-full flex flex-col gap-4">
      {/* Main Stage with Zoom */}
      <div
        ref={containerRef}
        className="relative w-full h-full min-h-[250px] bg-[#050505] rounded-2xl overflow-hidden border border-white/[0.05] cursor-crosshair group flex-1"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Image
          src={activeImage}
          alt="Product Asset"
          fill
          loading="lazy"
          className="object-cover transition-opacity duration-300"
          style={{ opacity: zoomStyle.display === "block" ? 0 : 1 }}
        />
        {/* Zoom Lens Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            ...zoomStyle,
            backgroundImage: `url(${activeImage})`,
            backgroundSize: "200%",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute top-4 left-4 font-sans text-[10px] md:text-xs tracking-[0.1em] text-white/50 uppercase z-10 pointer-events-none">
          Exhibit Visual // 360° Inspection
        </div>
      </div>

      {/* Thumbnail Track */}
      {productImages.length > 1 && (
        <div className="flex items-center gap-3">
          {productImages.map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(img)}
                className={`relative w-20 h-20 bg-white/[0.02] border rounded-lg transition-colors overflow-hidden cursor-pointer hover:border-zinc-500 ${
                  activeImage === img ? "border-white" : "border-white/[0.05]"
                }`}
              >
                <Image
                  src={img}
                  alt={`Angle ${i}`}
                  fill
                  loading="lazy"
                  className={`object-cover transition-opacity ${
                    activeImage === img ? "opacity-100" : "opacity-50 hover:opacity-100"
                  }`}
                />
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
