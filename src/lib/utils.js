import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional + Tailwind class names, resolving conflicts.
 * Used by all shadcn/ui components.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
