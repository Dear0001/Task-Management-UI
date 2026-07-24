"use client";

/**
 * Full-area or section loading indicator (replaces ad-hoc spinners).
 */
export default function PageLoader({
  label,
  className = "",
  minHeight = "min-h-[40vh]",
}) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-3 px-4 ${minHeight} ${className}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="h-10 w-10 rounded-full border-[3px] border-primary/20 border-t-primary animate-spin sm:h-12 sm:w-12" />
      {label ? (
        <p className="text-center text-sm text-gray-500 sm:text-base">{label}</p>
      ) : null}
    </div>
  );
}
