"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── TYPES ─────────────────────────────────────────────────────────────────────
export type Category =
  | "ALL"
  | "CRICKET"
  | "FOOTBALL"
  | "TENNIS"
  | "BADMINTON"
  | "PICKLEBALL"
  | "APPAREL";

export type Grade =
  | "ALL GRADES"
  | "FIFA PRO"
  | "ITF"
  | "BWF"
  | "ISF"
  | "UNGRADED";

export type SortBy =
  | "MOQ LOW-HIGH"
  | "MOQ HIGH-LOW"
  | "NEWEST"
  | "HSN CODE";

export interface FilterBarProps {
  selectedCategory: Category;
  selectedGrade: Grade;
  searchQuery: string;
  sortBy: SortBy;
  resultCount: number;
  onCategoryChange: (c: Category) => void;
  onGradeChange: (g: Grade) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (s: SortBy) => void;
}

const CATEGORIES: Category[] = [
  "ALL",
  "CRICKET",
  "FOOTBALL",
  "TENNIS",
  "BADMINTON",
  "PICKLEBALL",
  "APPAREL",
];

const GRADES: Grade[] = [
  "ALL GRADES",
  "FIFA PRO",
  "ITF",
  "BWF",
  "ISF",
  "UNGRADED",
];

const SORT_OPTIONS: SortBy[] = [
  "MOQ LOW-HIGH",
  "MOQ HIGH-LOW",
  "NEWEST",
  "HSN CODE",
];

// ── FILTER BAR COMPONENT ──────────────────────────────────────────────────────
export default function FilterBar({
  selectedCategory,
  selectedGrade,
  searchQuery,
  sortBy,
  resultCount,
  onCategoryChange,
  onGradeChange,
  onSearchChange,
  onSortChange,
}: FilterBarProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [hoveredGrade, setHoveredGrade] = useState<Grade | null>(null);

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      className="sticky top-0 z-40 h-14 flex items-center px-8 gap-8"
      style={{
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* ── LEFT: Search ── */}
      <motion.div
        animate={{ width: searchFocused ? 300 : 220 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex items-center gap-2 shrink-0"
      >
        {/* Search Icon */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="shrink-0"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          <circle
            cx="6"
            cy="6"
            r="4.5"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M10 10L13 13"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>

        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          placeholder="SEARCH CATALOGUE ( / )..."
          className="w-full bg-transparent outline-none pr-6"
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "10px",
            letterSpacing: "0.12em",
            color: "rgba(255,255,255,0.88)",
          }}
        />

        {/* Clear Button */}
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-1 text-white/40 hover:text-white/80 transition-colors"
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "12px",
            }}
            title="Clear search"
          >
            ×
          </button>
        )}

        {/* Animated bottom border */}
        <div
          className="absolute bottom-0 left-0 h-px w-full"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 h-px"
          animate={{ width: searchFocused ? "100%" : "0%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ background: "rgba(255,255,255,0.2)" }}
        />
      </motion.div>

      {/* ── DIVIDER ── */}
      <div
        className="h-4 w-px shrink-0"
        style={{ background: "rgba(255,255,255,0.08)" }}
      />

      {/* ── CENTER: Category + Grade filters (scrollable on mobile) ── */}
      <div className="flex items-center gap-6 overflow-x-auto flex-1 scrollbar-hide">
        {/* Category pills */}
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            onMouseEnter={() => setHoveredCategory(cat)}
            onMouseLeave={() => setHoveredCategory(null)}
            className="relative shrink-0 pb-1 transition-colors duration-200"
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.22em",
              color:
                selectedCategory === cat
                  ? "rgba(255,255,255,0.80)"
                  : hoveredCategory === cat
                  ? "rgba(255,255,255,0.50)"
                  : "rgba(255,255,255,0.22)",
            }}
          >
            {cat}
            {/* Active underline */}
            <motion.div
              className="absolute bottom-0 left-0 h-px"
              animate={{
                width: selectedCategory === cat ? "100%" : "0%",
                opacity: selectedCategory === cat ? 0.5 : 0,
              }}
              transition={{ duration: 0.2 }}
              style={{ background: "rgba(255,255,255,0.5)" }}
            />
          </button>
        ))}

        {/* Divider between category and grade */}
        <div
          className="h-4 w-px shrink-0"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        {/* Grade pills */}
        {GRADES.map((grade) => (
          <button
            key={grade}
            onClick={() => onGradeChange(grade)}
            onMouseEnter={() => setHoveredGrade(grade)}
            onMouseLeave={() => setHoveredGrade(null)}
            className="relative shrink-0 pb-1 transition-colors duration-200"
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.22em",
              color:
                selectedGrade === grade
                  ? "rgba(255,255,255,0.80)"
                  : hoveredGrade === grade
                  ? "rgba(255,255,255,0.50)"
                  : "rgba(255,255,255,0.22)",
            }}
          >
            {grade}
            <motion.div
              className="absolute bottom-0 left-0 h-px"
              animate={{
                width: selectedGrade === grade ? "100%" : "0%",
                opacity: selectedGrade === grade ? 0.5 : 0,
              }}
              transition={{ duration: 0.2 }}
              style={{ background: "rgba(255,255,255,0.5)" }}
            />
          </button>
        ))}
      </div>

      {/* ── RIGHT: Count + Sort ── */}
      <div className="flex items-center gap-6 shrink-0">
        {/* Result count */}
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            letterSpacing: "0.15em",
            color: "rgba(255,255,255,0.18)",
          }}
        >
          {resultCount} PRODUCTS
        </span>

        {/* Custom Sort Dropdown */}
        <div ref={sortRef} className="relative">
          <button
            onClick={() => setSortOpen((p) => !p)}
            className="flex items-center gap-2"
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "9px",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.40)",
            }}
          >
            SORT: {sortBy}{" "}
            <motion.span
              animate={{ rotate: sortOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              ↓
            </motion.span>
          </button>

          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 z-50"
                style={{
                  background: "#0A0A0A",
                  border: "1px solid rgba(255,255,255,0.07)",
                  minWidth: "160px",
                }}
              >
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      onSortChange(opt);
                      setSortOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 transition-colors duration-150"
                    style={{
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                      color:
                        sortBy === opt
                          ? "rgba(255,255,255,0.88)"
                          : "rgba(255,255,255,0.35)",
                      background:
                        sortBy === opt
                          ? "rgba(255,255,255,0.03)"
                          : "transparent",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.7)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        sortBy === opt
                          ? "rgba(255,255,255,0.88)"
                          : "rgba(255,255,255,0.35)";
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
