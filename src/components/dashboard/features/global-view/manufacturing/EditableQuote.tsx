"use client";

import React, { useState } from "react";
import { EditableText } from "@/components/dashboard/shared/EditableText";
import { useProductStore } from "@/lib/store";

export function EditableQuote() {
  const { isEditMode } = useProductStore();
  const [quote, setQuote] = useState(
    `Every product that leaves our factory floor carries a craft tradition fused with modern precision.`
  );

  return (
    <EditableText
      as="p"
      multiline
      value={quote}
      onChange={setQuote}
      isEditing={isEditMode}
      className="text-lg font-serif text-[#F9F6EE] leading-relaxed tracking-tight mb-5"
    />
  );
}
