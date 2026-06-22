import React from "react";

export function EditableText({
  value,
  onChange,
  isEditing,
  className,
  as: Tag = "p",
  multiline = false,
}: {
  value: string;
  onChange: (v: string) => void;
  isEditing: boolean;
  className?: string;
  as?: "p" | "span" | "h2";
  multiline?: boolean;
}) {
  if (!isEditing) return <Tag className={className}>{value}</Tag>;

  if (multiline) {
    return (
      <textarea
        defaultValue={value}
        rows={4}
        onBlur={(e) => onChange(e.target.value.trim())}
        className={`${className} bg-transparent border border-[#D4CAA3]/20 outline-none w-full resize-none focus:border-[#D4CAA3]/50 transition-colors px-3 py-2`}
      />
    );
  }

  return (
    <input
      defaultValue={value}
      onBlur={(e) => onChange(e.target.value.trim())}
      className={`${className} bg-transparent border-b border-[#D4CAA3]/30 outline-none w-full focus:border-[#D4CAA3] transition-colors`}
    />
  );
}
