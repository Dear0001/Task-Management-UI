"use client";

/**
 * Primary action button: disables while loading and shows a spinner.
 * Use for form submits and async actions so users cannot double-submit.
 */
export default function LoadingButton({
  type = "button",
  loading = false,
  disabled = false,
  loadingLabel,
  children,
  className = "",
  ...rest
}) {
  const isBusy = loading || disabled;
  return (
    <button
      type={type}
      disabled={isBusy}
      aria-busy={loading}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
      {...rest}
    >
      {loading ? (
        <>
          <span
            className="inline-block h-4 w-4 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin opacity-90"
            aria-hidden
          />
          <span>{loadingLabel ?? children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
