import React from "react";

interface InstitutionalNarrativeProps {
  location: string;
  name: string;
  yearsInTrade: number | string;
  globalPresenceCount: number;
  children?: React.ReactNode;
}

export function InstitutionalNarrative({
  location,
  name,
  yearsInTrade,
  globalPresenceCount,
  children,
}: InstitutionalNarrativeProps) {
  return (
    <div className="lg:col-span-5 flex flex-col">
      <h3 className="font-serif text-xl font-bold tracking-wide text-[#D4CAA3] mb-4">
        ABOUT THE INSTITUTION
      </h3>
      <p className="font-sans text-sm leading-relaxed text-zinc-400 font-normal">
        Based out of the industrial trade zones of {location},
        <span className="text-white font-medium"> {name}</span> has established a verified
        {" "}{yearsInTrade}-year sovereign footprint in international commerce. Managing
        active trade pipelines routing through to <span className="text-white font-medium">{globalPresenceCount} countries</span>,
        the entity integrates physical craftsmanship with institutional regulatory compliance.
      </p>
      {children}
    </div>
  );
}
