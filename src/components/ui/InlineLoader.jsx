"use client";

/** Compact spinner for infinite scroll footers, inline blocks, etc. */
export default function InlineLoader({ className = "" }) {
  return (
    <div
      className={`flex justify-center py-4 sm:py-6 ${className}`}
      role="status"
      aria-label="Loading"
    >
      <div className="h-8 w-8 rounded-full border-2 border-primary/25 border-t-primary animate-spin" />
    </div>
  );
}
